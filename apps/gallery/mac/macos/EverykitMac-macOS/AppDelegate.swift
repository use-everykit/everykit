import SwiftUI
import React
import React_RCTAppDelegate
import ReactAppDependencyProvider

@main
struct EverykitMacApp: App {
  @NSApplicationDelegateAdaptor(AppDelegate.self) var appDelegate

  var body: some Scene {
    Window("Everykit", id: "main") {
      ReactNativeView(factory: appDelegate.reactNativeFactory)
        .ignoresSafeArea()
    }
    .windowStyle(.hiddenTitleBar)
    .defaultSize(width: 1280, height: 720)
  }
}

class AppDelegate: NSObject, NSApplicationDelegate {
  private let reactNativeDelegate: ReactNativeDelegate
  let reactNativeFactory: RCTReactNativeFactory

  override init() {
    let delegate = ReactNativeDelegate()
    let factory = RCTReactNativeFactory(delegate: delegate)
    delegate.dependencyProvider = RCTAppDependencyProvider()

    reactNativeDelegate = delegate
    reactNativeFactory = factory
    super.init()
  }
}

class ReactNativeDelegate: RCTDefaultReactNativeFactoryDelegate {
  override func sourceURL(for bridge: RCTBridge) -> URL? {
    bundleURL()
  }

  override func bundleURL() -> URL? {
#if DEBUG
    RCTBundleURLProvider.sharedSettings().jsBundleURL(forBundleRoot: "index")
#else
    Bundle.main.url(forResource: "main", withExtension: "jsbundle")
#endif
  }
}

struct ReactNativeView: NSViewRepresentable {
  let factory: RCTReactNativeFactory

  func makeNSView(context: Context) -> NSView {
    let view = factory.rootViewFactory.view(withModuleName: "EverykitMac")
    // React Native starts with white, which flashes in dark mode.
    (view as? RCTUIView)?.backgroundColor = NSColor(resource: .page)
    return view
  }

  func updateNSView(_ nsView: NSView, context: Context) {}
}
