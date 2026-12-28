#if os(macOS)
import AppKit
import Carbon.HIToolbox

/// The window gets the keyboard when the focused view goes away, such as a button that was pressed.
/// The escape key still has to close the modal around it then.
@MainActor
struct ModalEscape {
  func take(_ event: NSEvent, in window: NSWindow) -> Bool {
    guard
      Int(event.keyCode) == kVK_Escape,
      window.focusedView == nil || window.focusedView == window.contentView,
      let modal = window.contentView?.topModal
    else { return false }
    modal.keyDown(with: event)
    return true
  }
}
#endif
