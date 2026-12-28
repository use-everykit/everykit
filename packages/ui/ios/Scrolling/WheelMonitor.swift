#if os(macOS)
import AppKit

/// A long text field takes every turn of the wheel, also when all of its text is in sight. The page
/// would stop under the mouse, so it gets those turns instead.
@MainActor
final class WheelMonitor {
  init() {
    NSEvent.addLocalMonitorForEvents(matching: .scrollWheel) { [weak self] event in
      MainActor.assumeIsolated { self?.passesOnCurrentTurn() ?? false } ? nil : event
    }
  }

  private func passesOnCurrentTurn() -> Bool {
    guard
      let event = NSApp.currentEvent,
      let content = event.window?.contentView,
      let place = content.superview?.convert(event.locationInWindow, from: nil),
      let field = content.hitTest(place) as? NSTextView,
      field.isReactField,
      let frame = field.enclosingScrollView,
      let page = frame.superview?.enclosingScrollView,
      field.frame.height <= frame.contentSize.height
    else { return false }
    page.scrollWheel(with: event)
    return true
  }
}
#endif
