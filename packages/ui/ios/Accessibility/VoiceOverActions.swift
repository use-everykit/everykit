#if os(macOS)
import AppKit

/// React Native tells VoiceOver of its buttons and sliders, but not how to press or move them. This
/// adds what its views lack, and leaves alone what a later version brings along.
@MainActor
struct VoiceOverActions {
  private static let actions: [(missing: Selector, ours: Selector)] = [
    (#selector(NSView.accessibilityPerformPress), #selector(NSView.everykitPress)),
    (#selector(NSView.accessibilityPerformIncrement), #selector(NSView.everykitIncrement)),
    (#selector(NSView.accessibilityPerformDecrement), #selector(NSView.everykitDecrement)),
  ]

  init() {
    guard let reactView = NSClassFromString("RCTViewComponentView") else { return }
    for (missing, ours) in Self.actions {
      guard let method = class_getInstanceMethod(NSView.self, ours) else { continue }
      class_addMethod(
        reactView,
        missing,
        method_getImplementation(method),
        method_getTypeEncoding(method)
      )
    }
  }
}
#endif
