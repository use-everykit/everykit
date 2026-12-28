#if os(tvOS)
import UIKit

/// The keyboard fills the window and is made for all 1920 points of a TV. In an enlarged window it
/// would be cut off.
@MainActor
final class KeyboardSize: NSObject {
  private static let frameDuration: TimeInterval = 1 / 60
  /// The first keyboard takes a few frames to appear.
  private static let maxFrames: Int = 60

  private weak var window: UIWindow?
  private let scale: CGFloat

  init(window: UIWindow, scale: CGFloat) {
    self.window = window
    self.scale = scale
    super.init()
    NotificationCenter.default.addObserver(
      self,
      selector: #selector(editingBegan),
      name: UITextField.textDidBeginEditingNotification,
      object: nil
    )
  }

  @objc
  private func editingBegan() {
    shrinkKeyboard(framesLeft: Self.maxFrames)
  }

  private func shrinkKeyboard(framesLeft: Int) {
    guard framesLeft > 0 else { return }
    DispatchQueue.main.asyncAfter(deadline: .now() + Self.frameDuration) { [weak self] in
      guard let self else { return }
      if let keyboard = keyboardView {
        shrink(keyboard)
      } else {
        shrinkKeyboard(framesLeft: framesLeft - 1)
      }
    }
  }

  private func shrink(_ keyboard: UIView) {
    guard keyboard.transform.isIdentity else { return }
    keyboard.bounds.size.width *= scale
    keyboard.bounds.size.height *= scale
    keyboard.transform = CGAffineTransform(scaleX: 1 / scale, y: 1 / scale)
  }

  /// A dialog of React Native is presented too, and is already as large as the window. UIKit has no
  /// public type for the controller of the keyboard.
  private var keyboardView: UIView? {
    var top = window?.rootViewController
    while let next = top?.presentedViewController { top = next }
    guard let top, String(describing: type(of: top)).contains("InputViewController") else {
      return nil
    }
    return top.presentationController?.containerView
  }
}
#endif
