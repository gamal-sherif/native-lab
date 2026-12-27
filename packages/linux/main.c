#define _POSIX_C_SOURCE 200809L
#include "../desktop/server.h"
#include <gtk/gtk.h>
#include <webkit2/webkit2.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>

static GtkWindow *window;
static WebKitWebView *view;
static gboolean smoke, testing;
static int result=1, stage, tries;
static const char *script="window.NativeLabFiles={save:(name,data)=>window.webkit.messageHandlers.nativeFiles.postMessage({name,data}),printPage:()=>window.webkit.messageHandlers.nativeFiles.postMessage({print:true})};";
static const char *tests[]={
    "!!document.querySelector('.onboardingCard .guest')",
    "(()=>{document.querySelector('.guest').click();return true})()",
    "!!document.querySelector('.overviewDashboard')",
    "(()=>{location.hash='#project-studio/tasks';return true})()",
    "!!document.querySelector('main textarea') && [...document.querySelectorAll('button')].some(b=>b.textContent.includes('Validate project'))",
    "(()=>{[...document.querySelectorAll('button')].find(b=>b.textContent.includes('Validate project')).click();return true})()",
    "document.body.innerText.includes('TypeScript passed')"
};
static gboolean local(const char *uri) {
    return uri && (g_str_has_prefix(uri,"http://127.0.0.1:41873/"));
}
static void alert(const char *text) {
    GtkWidget *dialog=gtk_message_dialog_new(window,GTK_DIALOG_MODAL,GTK_MESSAGE_ERROR,GTK_BUTTONS_CLOSE,"%s",text);
    gtk_dialog_run(GTK_DIALOG(dialog)); gtk_widget_destroy(dialog);
}
static gboolean gate(WebKitWebView *v,WebKitPolicyDecision *decision,WebKitPolicyDecisionType type,gpointer unused) {
    (void)v;(void)unused;
    if(type==WEBKIT_POLICY_DECISION_TYPE_NAVIGATION_ACTION || type==WEBKIT_POLICY_DECISION_TYPE_NEW_WINDOW_ACTION) {
        WebKitNavigationAction *action=webkit_navigation_policy_decision_get_navigation_action(WEBKIT_NAVIGATION_POLICY_DECISION(decision));
        if(type==WEBKIT_POLICY_DECISION_TYPE_NEW_WINDOW_ACTION || !local(webkit_uri_request_get_uri(webkit_navigation_action_get_request(action)))) {
            webkit_policy_decision_ignore(decision);return TRUE;
        }
    }
    return FALSE;
}
static void bridge(WebKitUserContentManager *manager,WebKitJavascriptResult *message,gpointer unused) {
    (void)manager;(void)unused;
    if(!local(webkit_web_view_get_uri(view)))return;
    JSCValue *obj=webkit_javascript_result_get_js_value(message);
    if(!jsc_value_is_object(obj))return;
    JSCValue *print=jsc_value_object_get_property(obj,"print");
    if(jsc_value_is_boolean(print)&&jsc_value_to_boolean(print)){
        g_object_unref(print);WebKitPrintOperation *op=webkit_print_operation_new(view);
        webkit_print_operation_run_dialog(op,window);g_object_unref(op);return;
    }
    g_object_unref(print);
    JSCValue *n=jsc_value_object_get_property(obj,"name"),*d=jsc_value_object_get_property(obj,"data");
    if(!jsc_value_is_string(n)||!jsc_value_is_string(d)){g_object_unref(n);g_object_unref(d);return;}
    char *name=jsc_value_to_string(n),*encoded=jsc_value_to_string(d);
    g_object_unref(n);g_object_unref(d);
    if(g_regex_match_simple("^native-lab-[A-Za-z0-9_-]{1,120}\\.(zip|svg|json)$",name,0,0) && strlen(encoded)<=32u*1024*1024){
        gsize size=0;guchar *data=g_base64_decode(encoded,&size);
        GtkWidget *dialog=gtk_file_chooser_dialog_new("Save Native Lab file",window,GTK_FILE_CHOOSER_ACTION_SAVE,"Cancel",GTK_RESPONSE_CANCEL,"Save",GTK_RESPONSE_ACCEPT,NULL);
        gtk_file_chooser_set_do_overwrite_confirmation(GTK_FILE_CHOOSER(dialog),TRUE);
        gtk_file_chooser_set_current_name(GTK_FILE_CHOOSER(dialog),name);
        if(gtk_dialog_run(GTK_DIALOG(dialog))==GTK_RESPONSE_ACCEPT){
            char *path=gtk_file_chooser_get_filename(GTK_FILE_CHOOSER(dialog));GError *error=NULL;
            if(!g_file_set_contents(path,(const char*)data,size,&error)){alert(error->message);g_error_free(error);}
            g_free(path);
        }
        gtk_widget_destroy(dialog);g_free(data);
    }
    g_free(name);g_free(encoded);
}
static gboolean step(gpointer unused);
static void evaluated(GObject *object,GAsyncResult *res,gpointer unused) {
    (void)unused;GError *error=NULL;
    JSCValue *value=webkit_web_view_evaluate_javascript_finish(WEBKIT_WEB_VIEW(object),res,&error);
    gboolean okay=value && jsc_value_is_boolean(value) && jsc_value_to_boolean(value);
    if(value)g_object_unref(value);if(error)g_error_free(error);
    if(okay){stage++;tries=0;}else tries++;
    if(stage==(int)G_N_ELEMENTS(tests)){g_print("Linux WebKit guest onboarding and project TypeScript validation passed\n"); result=0;gtk_main_quit();return;}
    if(tries>=120){g_printerr("Smoke test failed: %s\n",tests[stage]);gtk_main_quit();return;}
    g_timeout_add(250,step,NULL);
}
static gboolean step(gpointer unused) {
    (void)unused;
    webkit_web_view_evaluate_javascript(view,tests[stage],-1,NULL,NULL,NULL,evaluated,NULL);return G_SOURCE_REMOVE;
}
static void loaded(WebKitWebView *v,WebKitLoadEvent event,gpointer unused) {
    (void)v;(void)unused;
    if(smoke&&!testing&&event==WEBKIT_LOAD_FINISHED){testing=TRUE;g_timeout_add(250,step,NULL);}
}
static gboolean deadline(gpointer unused){(void)unused;g_printerr("Smoke test timed out\n");gtk_main_quit();return G_SOURCE_REMOVE;}
int main(int argc,char **argv) {
    smoke=argc>1&&!strcmp(argv[1],"--smoke-test");
    gtk_init(NULL,NULL);
    char *exe=g_file_read_link("/proc/self/exe",NULL);
    if(!exe)return 1;
    char *dir=g_path_get_dirname(exe),*site=g_build_filename(dir,"site",NULL);
    if(nl_start(site)){const char *msg="Native Lab could not open its local course. Close other instances and try again.";if(smoke)g_printerr("%s\n",msg);else alert(msg);return 1;}
    g_free(site);g_free(dir);g_free(exe);
    WebKitWebContext *context;
    if(smoke){context=webkit_web_context_new_ephemeral();}
    else {
        char *data=g_build_filename(g_get_user_data_dir(),"native-lab","webkit",NULL);
        char *cache=g_build_filename(g_get_user_cache_dir(),"native-lab","webkit",NULL);
        WebKitWebsiteDataManager *manager=webkit_website_data_manager_new("base-data-directory",data,"base-cache-directory",cache,NULL);
        context=webkit_web_context_new_with_website_data_manager(manager);
        g_object_unref(manager);g_free(data);g_free(cache);
    }
    window=GTK_WINDOW(gtk_window_new(GTK_WINDOW_TOPLEVEL));
    gtk_window_set_title(window,"Native Lab 0.1.1");
    gtk_window_set_default_size(window,1380,900);
    gtk_widget_set_size_request(GTK_WIDGET(window),480,480);
    view=WEBKIT_WEB_VIEW(webkit_web_view_new_with_context(context)); g_object_unref(context);
    WebKitUserContentManager *user=webkit_web_view_get_user_content_manager(view);
    g_signal_connect(user,"script-message-received::nativeFiles",G_CALLBACK(bridge),NULL);
    webkit_user_content_manager_register_script_message_handler(user,"nativeFiles");
    WebKitUserScript *inject=webkit_user_script_new(script,WEBKIT_USER_CONTENT_INJECT_TOP_FRAME,WEBKIT_USER_SCRIPT_INJECT_AT_DOCUMENT_START,NULL,NULL);
    webkit_user_content_manager_add_script(user,inject);webkit_user_script_unref(inject);
    g_signal_connect(view,"decide-policy",G_CALLBACK(gate),NULL);
    g_signal_connect(view,"load-changed",G_CALLBACK(loaded),NULL);
    gtk_container_add(GTK_CONTAINER(window),GTK_WIDGET(view));
    g_signal_connect(window,"destroy",G_CALLBACK(gtk_main_quit),NULL);
    gtk_widget_show_all(GTK_WIDGET(window));
    webkit_web_view_load_uri(view,NL_HOME);
    if(smoke)g_timeout_add_seconds(120,deadline,NULL);else result=0;
    gtk_main();return result;
}
