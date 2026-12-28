#if os(macOS)
import AppKit

extension NSWindow {
  /// The view with the keyboard. All fields with one line share an editor, which stands for the
  /// field here.
  var focusedView: NSView? {
    guard let editor = firstResponder as? NSTextView, editor.isFieldEditor else {
      return firstResponder as? NSView
    }
    return editor.delegate as? NSTextField
  }
}
#endif
