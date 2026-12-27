using Microsoft.Web.WebView2.Core;
using Microsoft.Web.WebView2.WinForms;
using System;
using System.Drawing;
using System.IO;
using System.IO.Compression;
using System.Reflection;
using System.Threading.Tasks;
using System.Windows.Forms;

internal static class Program
{
    private const string Host = "nativelab.example";
    private const string Home = "https://" + Host + "/index.html";

    [STAThread]
    private static int Main(string[] args)
    {
        bool smoke = Array.IndexOf(args, "--smoke-test") >= 0;
        ApplicationConfiguration.Initialize();
        using var window = new Form {
            Text = "Native Lab 0.1.1", BackColor = Color.FromArgb(12, 16, 29),
            StartPosition = FormStartPosition.CenterScreen,
            Size = new Size(1350, 900), MinimumSize = new Size(480, 480),
            Icon = Icon.ExtractAssociatedIcon(Environment.ProcessPath)
        };
        using var view = new WebView2 {
            Dock = DockStyle.Fill, DefaultBackgroundColor = window.BackColor
        };
        window.Controls.Add(view);
        var home = Path.Combine(Environment.GetFolderPath(
            Environment.SpecialFolder.LocalApplicationData), "Native Lab");
        var folder = Path.Combine(home, "sessions", Guid.NewGuid().ToString("N"));
        var site = Path.Combine(folder, "site");
        int result = smoke ? 1 : 0;
        window.Shown += async (_, _) => {
            try {
                using (var stream = Assembly.GetExecutingAssembly().GetManifestResourceStream("site.zip"))
                    ZipFile.ExtractToDirectory(stream, site);
                var profile = Path.Combine(smoke ? folder : home, "WebView2");
                var environment = await CoreWebView2Environment.CreateAsync(null, profile);
                await view.EnsureCoreWebView2Async(environment);
                var core = view.CoreWebView2;
                core.SetVirtualHostNameToFolderMapping(Host, site, CoreWebView2HostResourceAccessKind.DenyCors);
                core.Settings.AreDevToolsEnabled = false;
                core.Settings.AreHostObjectsAllowed = false;
                core.Settings.IsWebMessageEnabled = false;
                core.NavigationStarting += (_, e) => {
                    if (!Uri.TryCreate(e.Uri, UriKind.Absolute, out var url) ||
                        url.GetLeftPart(UriPartial.Path) != Home) e.Cancel = true;
                };
                core.NewWindowRequested += (_, e) => e.Handled = true;
                core.PermissionRequested += (_, e) => e.State = CoreWebView2PermissionState.Deny;
                core.Navigate(Home);
                if (smoke) {
                    await WaitFor(core, "document.querySelector('.onboardingCard .guest') != null");
                    await core.ExecuteScriptAsync("document.querySelector('.guest').click()");
                    await WaitFor(core, "document.querySelector('.overviewDashboard') != null");
                    await core.ExecuteScriptAsync("location.hash = '#project-studio/tasks'");
                    await WaitFor(core, "document.querySelector('main textarea') != null");
                    await core.ExecuteScriptAsync("[...document.querySelectorAll('button')].find(b=>b.textContent.includes('Validate project')).click()");
                    await WaitFor(core, "document.body.innerText.includes('TypeScript passed')");
                    result = 0;
                    window.Close();
                }
            } catch (Exception error) {
                result = 1;
                if (smoke) File.WriteAllText("smoke-error.txt", error.ToString());
                else MessageBox.Show(window, error is WebView2RuntimeNotFoundException
                    ? "Install Microsoft Edge WebView2 Runtime and reopen Native Lab."
                    : error.Message, "Native Lab could not start");
                window.Close();
            }
        };
        Application.Run(window);
        view.Dispose();
        try { Directory.Delete(folder, true); } catch (IOException) { }
        catch (UnauthorizedAccessException) { }
        return result;
    }

    private static async Task WaitFor(CoreWebView2 core, string test)
    {
        for (int i = 0; i < 120; i++) {
            await Task.Delay(250);
            if (await core.ExecuteScriptAsync(test) == "true") return;
        }
        throw new TimeoutException("Native Lab smoke check failed: " + test);
    }
}
