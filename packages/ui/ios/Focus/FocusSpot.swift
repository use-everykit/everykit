#if os(tvOS)
import UIKit

/// Where a view was, to find the closest one once it is gone.
@MainActor
struct FocusSpot {
  private(set) weak var view: UIView?
  private weak var list: UIScrollView?
  private let frame: CGRect

  init?(_ view: UIView) {
    guard let list = view.scrollViewsAround.last else { return nil }
    self.view = view
    self.list = list
    frame = view.frame(in: list)
  }

  var isOnScreen: Bool { list?.window != nil }

  func isOnSameScreen(as other: UIView) -> Bool {
    guard let list else { return false }
    return list.screenView === other.screenView
  }

  /// The view that takes over when the system chose another by itself: the closest one if this one
  /// is gone, or this one if it could not have the focus for a moment, such as under a message.
  func successor(in context: UIFocusUpdateContext) -> UIView? {
    guard context.focusHeading.isEmpty, let list, list.window != nil else { return nil }
    let successor: UIView?
    if isStillThere(in: list) {
      successor = context.previouslyFocusedView == nil ? view : nil
    } else {
      successor = list.focusableViews.min {
        distance(to: $0, in: list) < distance(to: $1, in: list)
      }
    }
    return successor === context.nextFocusedView ? nil : successor
  }

  /// The same view may be somewhere else by now.
  private func isStillThere(in list: UIScrollView) -> Bool {
    guard let view, view.isDescendant(of: list), view.canBecomeFocused else { return false }
    let now = view.frame(in: list)
    return abs(now.minX - frame.minX) < 1 && abs(now.width - frame.width) < 1
  }

  /// Better far along the same row than in the next one.
  private func distance(to other: UIView, in list: UIScrollView) -> CGFloat {
    let other = other.frame(in: list)
    return hypot(other.minX - frame.minX, (other.midY - frame.midY) * 10)
  }
}
#endif
