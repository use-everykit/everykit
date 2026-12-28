#if os(tvOS)
import UIKit

@MainActor
extension Notification {
  var focusContext: UIFocusUpdateContext? {
    userInfo?[UIFocusSystem.focusUpdateContextUserInfoKey] as? UIFocusUpdateContext
  }
}
#endif
