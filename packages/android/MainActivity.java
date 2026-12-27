package io.github.gamal_sherif.nativelab;

import android.app.Activity;
import android.content.Intent;
import android.graphics.Insets;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.print.PrintManager;
import android.util.Base64;
import android.view.WindowInsets;
import android.webkit.*;
import android.widget.Toast;
import java.io.*;

public final class MainActivity extends Activity {
    private static final String HOST = "appassets.androidplatform.net";
    private static final int IMPORT = 1, EXPORT = 2;
    private WebView web;
    private ValueCallback<Uri[]> chooser;
    private byte[] pending;

    private boolean local(Uri url) {
        return "https".equals(url.getScheme()) && HOST.equals(url.getAuthority());
    }

    private WebResourceResponse load(Uri url) {
        String path = url.getPath();
        if (local(url) && path != null && path.matches("/[A-Za-z0-9._/-]+") && !path.contains("..")) {
            String type = android.webkit.MimeTypeMap.getSingleton()
                .getMimeTypeFromExtension(path.substring(path.lastIndexOf('.') + 1));
            if (path.endsWith(".js")) type = "text/javascript";
            if (path.endsWith(".css")) type = "text/css";
            if (path.endsWith(".woff2")) type = "font/woff2";
            if (path.endsWith(".webmanifest")) type = "application/manifest+json";
            if (path.endsWith(".svg")) type = "image/svg+xml";
            if (type == null) type = "application/octet-stream";
            try {
                return new WebResourceResponse(type, type.startsWith("text/") ? "UTF-8" : null,
                    getAssets().open("site" + path));
            } catch (IOException ignored) { }
        }
        return new WebResourceResponse("text/plain", "UTF-8", 404, "Not Found", null,
            new ByteArrayInputStream(new byte[0]));
    }

    @Override public void onCreate(Bundle state) {
        super.onCreate(state);
        web = new WebView(this);
        web.setBackgroundColor(0xff101525);
        if (Build.VERSION.SDK_INT >= 35) {
            web.setOnApplyWindowInsetsListener((v, insets) -> {
                Insets edges = insets.getInsets(WindowInsets.Type.systemBars()
                    | WindowInsets.Type.displayCutout() | WindowInsets.Type.ime());
                v.setPadding(edges.left, edges.top, edges.right, edges.bottom);
                return WindowInsets.CONSUMED;
            });
        }
        setContentView(web);
        WebSettings settings = web.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(false);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        web.setWebViewClient(new WebViewClient() {
            @Override public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest r) {
                return load(r.getUrl());
            }
            @Override public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest r) {
                Uri u = r.getUrl();
                if (local(u) && "/index.html".equals(u.getPath())) return false;
                if (r.hasGesture() && r.isForMainFrame() && "https".equals(u.getScheme()) && !local(u)) {
                    try { startActivity(new Intent(Intent.ACTION_VIEW, u)); }
                    catch (android.content.ActivityNotFoundException e) { notice("No web browser available."); }
                }
                return true;
            }
        });
        web.setWebChromeClient(new WebChromeClient() {
            @Override public boolean onShowFileChooser(WebView view, ValueCallback<Uri[]> callback,
                                                       FileChooserParams params) {
                if (chooser != null) chooser.onReceiveValue(null);
                chooser = callback;
                startActivityForResult(new Intent(Intent.ACTION_OPEN_DOCUMENT)
                    .addCategory(Intent.CATEGORY_OPENABLE).setType("*/*"), IMPORT);
                return true;
            }
        });
        // All resources are bundled. No network permission, remote frames or file URLs.
        web.addJavascriptInterface(new Files(), "NativeLabFiles");
        web.loadUrl("https://" + HOST + "/index.html");
    }

    public final class Files {
        @JavascriptInterface public void save(String name, String encoded) {
            if (name == null || !name.matches("native-lab-[A-Za-z0-9_-]{1,120}\\.(zip|svg|json)")) return;
            if (encoded == null || encoded.length() > 32 * 1024 * 1024) {
                runOnUiThread(() -> notice("Export exceeds the 24 MB limit."));
                return;
            }
            String mime = name.endsWith(".zip") ? "application/zip"
                : name.endsWith(".svg") ? "image/svg+xml" : "application/json";
            byte[] bytes;
            try { bytes = Base64.decode(encoded, Base64.DEFAULT); }
            catch (IllegalArgumentException e) { return; }
            runOnUiThread(() -> {
                if (pending != null || isFinishing()) return;
                pending = bytes;
                startActivityForResult(new Intent(Intent.ACTION_CREATE_DOCUMENT)
                    .addCategory(Intent.CATEGORY_OPENABLE).setType(mime)
                    .putExtra(Intent.EXTRA_TITLE, name), EXPORT);
            });
        }
        @JavascriptInterface public void printPage() {
            runOnUiThread(() -> getSystemService(PrintManager.class).print("Native Lab",
                web.createPrintDocumentAdapter("Native Lab"), null));
        }
    }

    private void notice(String text) { Toast.makeText(this, text, Toast.LENGTH_LONG).show(); }

    @Override protected void onActivityResult(int code, int result, Intent intent) {
        super.onActivityResult(code, result, intent);
        Uri uri = result == RESULT_OK && intent != null ? intent.getData() : null;
        if (uri != null && !"content".equals(uri.getScheme())) uri = null;
        if (code == IMPORT && chooser != null) {
            chooser.onReceiveValue(uri == null ? null : new Uri[]{uri});
            chooser = null;
        } else if (code == EXPORT) {
            byte[] data = pending;
            pending = null;
            if (uri == null || data == null) return;
            final Uri target = uri;
            new Thread(() -> {
                try (OutputStream stream = getContentResolver().openOutputStream(target, "wt")) {
                    if (stream == null) throw new IOException();
                    stream.write(data);
                } catch (IOException | SecurityException e) {
                    runOnUiThread(() -> notice("Could not save the file."));
                    return;
                }
                runOnUiThread(() -> notice("Saved."));
            }).start();
        }
    }

    @Override public void onBackPressed() {
        if (web.canGoBack()) web.goBack();
        else super.onBackPressed();
    }

    @Override public void onDestroy() {
        if (chooser != null) chooser.onReceiveValue(null);
        web.destroy();
        super.onDestroy();
    }
}
