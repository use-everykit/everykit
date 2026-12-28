#if os(macOS)
import AppKit
import Carbon.HIToolbox

/// React Native hears no keys from a field with one line, and the escape key ends the app in any
/// field, as `hasKeyDownEventOrKeyUpEvent` is missing. So a field gets to see its keys before the
/// editor does, and the escape key leaves the field.
@MainActor
struct FieldKeys {
  /// Whether the field took the key, so that its editor has to go without.
  func take(_ event: NSEvent, in window: NSWindow) -> Bool {
    guard
      let editor = window.firstResponder as? NSTextView,
      let field = window.focusedView, field.isReactField,
      // The keys belong to the list of suggestions, as when writing Japanese.
      !editor.hasMarkedText()
    else { return false }

    let isEscape = Int(event.keyCode) == kVK_Escape
    if editor.isFieldEditor {
      if field.performKeyEquivalent(with: event) { return true }
    } else if isEscape {
      // Only tells React Native. A field with many lines claims every key it is offered this way.
      _ = field.performKeyEquivalent(with: event)
    }
    guard isEscape else { return false }
    window.makeFirstResponder(nil)
    return true
  }
}
#endif
