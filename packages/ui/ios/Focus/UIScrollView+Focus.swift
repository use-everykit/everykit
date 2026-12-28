#if os(tvOS)
import UIKit

extension UIScrollView {
  /// The closest view on the way that lies between `top` and `bottom` as a whole. Without `start`
  /// the way begins at the edge of what is in sight.
  func nextFocusableView(
    _ move: VerticalMove,
    from start: CGRect?,
    top: CGFloat,
    bottom: CGFloat
  ) -> UIView? {
    let origin = start ?? bounds
    // Neighbors may overlap by a rounded pixel.
    let edge: CGFloat
    switch move {
    case .down: edge = start.map { $0.maxY - 1 } ?? bounds.minY
    case .up: edge = start.map { $0.minY + 1 } ?? bounds.maxY
    }

    let distance: (CGRect) -> CGFloat = { frame in
      let along = move == .down ? frame.minY - origin.minY : origin.maxY - frame.maxY
      // Of several in one row, the one that is most in line.
      return along + abs(frame.midX - origin.midX) / 1000
    }

    return
      focusableViews
      .map { (view: $0, frame: $0.frame(in: self)) }
      .filter { move == .down ? $0.frame.minY >= edge : $0.frame.maxY <= edge }
      .filter { top <= $0.frame.minY && $0.frame.maxY <= bottom }
      .min { distance($0.frame) < distance($1.frame) }?
      .view
  }

  /// Half a screen further. Nothing if the list is already at that end.
  func nextOffset(_ move: VerticalMove) -> CGFloat? {
    guard isScrollEnabled else { return nil }
    let first = -adjustedContentInset.top
    let last = max(first, contentSize.height + adjustedContentInset.bottom - bounds.height)
    let step = bounds.height / 2 * (move == .down ? 1 : -1)
    let offset = min(max(contentOffset.y + step, first), last)
    return abs(offset - contentOffset.y) < 1 ? nil : offset
  }
}
#endif
