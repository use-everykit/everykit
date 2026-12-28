#if os(tvOS)
import UIKit

/// A step up or down within a list.
@MainActor
struct FocusStep {
  let move: VerticalMove
  let list: UIScrollView
  let previous: UIView
  let next: UIView

  init?(_ context: UIFocusUpdateContext) {
    guard
      let move = VerticalMove(context.focusHeading),
      let previous = context.previouslyFocusedView,
      let next = context.nextFocusedView,
      let list = previous.scrollViewsAround.first(where: next.isDescendant)
    else { return nil }
    self.move = move
    self.list = list
    self.previous = previous
    self.next = next
  }

  /// A view to the side that lies between the two.
  var skippedView: UIView? {
    let start = previous.frame(in: list)
    let goal = next.frame(in: list)
    let (upper, lower) = move == .down ? (start, goal) : (goal, start)
    guard upper.maxY < lower.minY else { return nil }
    return list.nextFocusableView(move, from: start, top: upper.maxY - 1, bottom: lower.minY + 1)
  }

  /// Whether a view is so far off that the way there would not be seen.
  func isLeap(to view: UIView) -> Bool {
    let goal = view.frame(in: list)
    let sight = list.bounds
    let gap = move == .down ? goal.minY - sight.maxY : sight.minY - goal.maxY
    return gap > sight.height / 2
  }
}
#endif
