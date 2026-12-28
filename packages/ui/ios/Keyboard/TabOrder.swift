#if os(macOS)
import AppKit
import Carbon.HIToolbox

/// New React Native apps get their window from SwiftUI, where the tab key does nothing in React
/// Native views. In an AppKit window it works, but also stops at views covered by a modal.
@MainActor
final class TabOrder {
  /// How much of the page stays in sight around the focused view.
  private static let margin: CGFloat = 24

  /// The place to go on from when a modal has closed.
  private weak var lastStop: NSView?

  /// Whether this moved the focus.
  func take(_ event: NSEvent, in window: NSWindow) -> Bool {
    guard
      Int(event.keyCode) == kVK_Tab,
      event.modifierFlags.isDisjoint(with: [.control, .option]),
      let content = window.contentView
    else { return false }

    let focused = window.focusedView
    let modal = content.topModal
    let stops = (modal ?? content).tabStops
    let index = focused.flatMap { stops.firstIndex(of: $0) }
    if index == nil {
      // Some other part of the app has the keyboard.
      guard modal != nil || focused == nil || focused == content else { return false }
    }
    // The key belongs to the text.
    if focused is NSTextView { return false }

    let start = index ?? lastStop.flatMap { stops.firstIndex(of: $0) }
    let isBackward = event.modifierFlags.contains(.shift)
    guard let next = stops.neighbor(of: start, isBackward: isBackward) else { return false }
    guard window.makeFirstResponder(next) else { return false }

    next.scrollToVisible(next.bounds.insetBy(dx: -Self.margin, dy: -Self.margin))
    if modal == nil { lastStop = next }
    return true
  }
}

extension [NSView] {
  /// Goes around at the ends. Without an index it is the first one, or the last on the way back.
  fileprivate func neighbor(of index: Int?, isBackward: Bool) -> NSView? {
    guard !isEmpty else { return nil }
    guard let index else { return isBackward ? last : first }
    return self[(index + (isBackward ? count - 1 : 1)) % count]
  }
}
#endif
