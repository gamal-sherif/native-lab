import AppKit
import WebKit

private let home = URL(string: "http://127.0.0.1:41873/index.html")!
private let bridge = """
window.NativeLabFiles = {
 save: (name, data) => window.webkit.messageHandlers.nativeFiles.postMessage({name, data}),
 printPage: () => window.webkit.messageHandlers.nativeFiles.postMessage({print: true})
};
"""

final class Shell: NSObject, NSApplicationDelegate, WKNavigationDelegate, WKUIDelegate, WKScriptMessageHandler {
    let smoke = CommandLine.arguments.contains("--smoke-test")
    var window: NSWindow!
    var web: WKWebView!

    func applicationDidFinishLaunching(_ notification: Notification) {
        let resources = Bundle.main.resourceURL!.appendingPathComponent("site")
        guard resources.path.withCString({ nl_start($0) }) == 0 else {
            finish("Native Lab could not open its local course. Close other instances and try again.")
            return
        }
        NSApp.setActivationPolicy(.regular)
        let config = WKWebViewConfiguration()
        if smoke { config.websiteDataStore = .nonPersistent() }
        config.userContentController.add(self, name: "nativeFiles")
        config.userContentController.addUserScript(WKUserScript(source: bridge,
            injectionTime: .atDocumentStart, forMainFrameOnly: true))
        web = WKWebView(frame: .zero, configuration: config)
        web.navigationDelegate = self
        web.uiDelegate = self
        web.underPageBackgroundColor = NSColor(red: 0.06, green: 0.08, blue: 0.13, alpha: 1)
        window = NSWindow(contentRect: NSRect(x: 0, y: 0, width: 1380, height: 900),
            styleMask: [.titled, .closable, .miniaturizable, .resizable],
            backing: .buffered, defer: false)
        window.title = "Native Lab 0.1.1"
        window.minSize = NSSize(width: 480, height: 480)
        window.contentView = web
        window.center()
        window.makeKeyAndOrderFront(nil)
        let menu = NSMenu()
        let item = NSMenuItem()
        menu.addItem(item)
        let submenu = NSMenu()
        submenu.addItem(withTitle: "Quit Native Lab", action: #selector(NSApplication.terminate(_:)), keyEquivalent: "q")
        item.submenu = submenu
        let editItem = NSMenuItem()
        menu.addItem(editItem)
        let edit = NSMenu(title: "Edit")
        edit.addItem(withTitle: "Undo", action: #selector(UndoManager.undo), keyEquivalent: "z")
        edit.addItem(withTitle: "Cut", action: #selector(NSText.cut(_:)), keyEquivalent: "x")
        edit.addItem(withTitle: "Copy", action: #selector(NSText.copy(_:)), keyEquivalent: "c")
        edit.addItem(withTitle: "Paste", action: #selector(NSText.paste(_:)), keyEquivalent: "v")
        edit.addItem(withTitle: "Select All", action: #selector(NSText.selectAll(_:)), keyEquivalent: "a")
        editItem.submenu = edit
        NSApp.mainMenu = menu
        NSApp.activate(ignoringOtherApps: true)
        web.load(URLRequest(url: home))
        if smoke { DispatchQueue.main.asyncAfter(deadline: .now() + 120) { self.finish("Smoke test timed out") } }
    }
    func local(_ url: URL?) -> Bool {
        guard let u = url else { return false }
        return u.scheme == "http" && u.host == "127.0.0.1" && u.port == 41873
    }
    func webView(_ webView: WKWebView, decidePolicyFor navigationAction: WKNavigationAction,
                 decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
        decisionHandler(local(navigationAction.request.url) ? .allow : .cancel)
    }
    func webView(_ webView: WKWebView, runOpenPanelWith parameters: WKOpenPanelParameters,
                 initiatedByFrame frame: WKFrameInfo, completionHandler: @escaping ([URL]?) -> Void) {
        let panel = NSOpenPanel()
        panel.canChooseDirectories = false
        panel.allowsMultipleSelection = parameters.allowsMultipleSelection
        panel.beginSheetModal(for: window) { completionHandler($0 == .OK ? panel.urls : nil) }
    }
    func userContentController(_ userContentController: WKUserContentController, didReceive message: WKScriptMessage) {
        guard message.frameInfo.isMainFrame, local(message.frameInfo.request.url),
              let body = message.body as? [String: Any] else { return }
        if body["print"] as? Bool == true {
            let operation = web.printOperation(with: NSPrintInfo.shared)
            operation.runModal(for: window, delegate: nil, didRun: nil, contextInfo: nil)
            return
        }
        guard let name = body["name"] as? String,
              name.range(of: "^native-lab-[A-Za-z0-9_-]{1,120}\\.(zip|svg|json)$", options: .regularExpression) != nil,
              let encoded = body["data"] as? String, encoded.utf8.count <= 32 * 1024 * 1024,
              let data = Data(base64Encoded: encoded) else { return }
        let panel = NSSavePanel()
        panel.nameFieldStringValue = name
        panel.beginSheetModal(for: window) { result in
            if result == .OK, let url = panel.url {
                do { try data.write(to: url, options: .atomic) }
                catch { let alert = NSAlert(error: error); alert.runModal() }
            }
        }
    }
    func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) {
        if smoke { test(0, 0) }
    }
    private let tests = [
        "!!document.querySelector('.onboardingCard .guest')",
        "(()=>{document.querySelector('.guest').click();return true})()",
        "!!document.querySelector('.overviewDashboard')",
        "(()=>{location.hash='#project-studio/tasks';return true})()",
        "!!document.querySelector('main textarea') && [...document.querySelectorAll('button')].some(b=>b.textContent.includes('Validate project'))",
        "(()=>{[...document.querySelectorAll('button')].find(b=>b.textContent.includes('Validate project')).click();return true})()",
        "document.body.innerText.includes('TypeScript passed')"
    ]
    func test(_ stage: Int, _ tries: Int) {
        if stage == tests.count { finish(nil); return }
        if tries >= 120 { finish("Smoke test failed: \(tests[stage])"); return }
        web.evaluateJavaScript(tests[stage]) { value, _ in
            let okay = value as? Bool == true
            DispatchQueue.main.asyncAfter(deadline: .now() + 0.25) { self.test(okay ? stage+1 : stage, okay ? 0 : tries+1) }
        }
    }
    func finish(_ error: String?) {
        if let error = error {
            FileHandle.standardError.write(Data((error + "\n").utf8))
            if !smoke {
                let alert = NSAlert(); alert.messageText = error; alert.runModal()
            }
            exit(1)
        }
        print("macOS WebKit guest onboarding and project TypeScript validation passed")
        exit(0)
    }
    func applicationShouldTerminateAfterLastWindowClosed(_ sender: NSApplication) -> Bool { true }
}
let app = NSApplication.shared
let shell = Shell()
app.delegate = shell
app.run()
