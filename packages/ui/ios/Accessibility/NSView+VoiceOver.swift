#if os(macOS)
import AppKit
import Carbon.HIToolbox

extension NSView {
  /// The space bar presses everything that the keyboard can reach.
  @objc
  func everykitPress() -> Bool {
    guard acceptsFirstResponder, let down = spaceBar(.keyDown), let up = spaceBar(.keyUp) else {
      return false
    }
    keyDown(with: down)
    keyUp(with: up)
    return true
  }

  @objc
  func everykitIncrement() -> Bool {
    adjust(with: "accessibilityIncrement")
  }

  @objc
  func everykitDecrement() -> Bool {
    adjust(with: "accessibilityDecrement")
  }

  /// React Native has these from the iPhone, where VoiceOver asks for them by another name.
  private func adjust(with name: String) -> Bool {
    let action = Selector((name))
    guard accessibilityRole() == .slider, responds(to: action) else { return false }
    perform(action)
    return true
  }

  private func spaceBar(_ type: NSEvent.EventType) -> NSEvent? {
    NSEvent.keyEvent(
      with: type,
      location: .zero,
      modifierFlags: [],
      timestamp: ProcessInfo.processInfo.systemUptime,
      windowNumber: window?.windowNumber ?? 0,
      context: nil,
      characters: " ",
      charactersIgnoringModifiers: " ",
      isARepeat: false,
      keyCode: UInt16(kVK_Space)
    )
  }
}
#endif
