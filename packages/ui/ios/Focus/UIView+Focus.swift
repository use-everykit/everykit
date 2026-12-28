#if os(tvOS)
import React
import UIKit

extension UIView {
  /// From the inside out.
  var scrollViewsAround: [UIScrollView] {
    sequence(first: self, next: \.superview).dropFirst().compactMap { $0 as? UIScrollView }
  }

  /// The view of the page or of the dialog that this is in.
  var screenView: UIView? {
    sequence(first: self, next: \.superview).reversed().first { !($0 is UIWindow) }
  }

  var focusableViews: [UIView] {
    subviews.flatMap { child -> [UIView] in
      if child.isHidden || child.alpha == 0 || !child.isUserInteractionEnabled { return [] }
      if child is ReadingPlace { return [] }
      return child.canBecomeFocused ? [child] : child.focusableViews
    }
  }

  var outermostScrollViews: [UIScrollView] {
    subviews.flatMap { child -> [UIScrollView] in
      if child.isHidden || child.alpha == 0 { return [] }
      if let list = child as? UIScrollView { return [list] }
      return child.outermostScrollViews
    }
  }

  func frame(in other: UIView) -> CGRect {
    convert(bounds, to: other)
  }

  /// The page or the dialog of React Native that this is in. It keeps the view that should get the
  /// focus.
  var focusRoot: (UIView & RCTTVFocusRoot)? {
    sequence(first: self, next: \.superview).lazy
      .compactMap { $0 as? UIView & RCTTVFocusRoot }
      .first
  }

  /// The root has its own favorite, which would win from any other way to ask.
  func takeFocus() {
    guard let root = focusRoot else { return }
    root.reactPreferredFocusedView = self
    root.setNeedsFocusUpdate()
    root.updateFocusIfNeeded()
  }
}
#endif
