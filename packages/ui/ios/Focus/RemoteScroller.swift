#if os(tvOS)
import UIKit

/// An Apple TV looks for the next button straight ahead. It misses those to the side, gives up when
/// there is none nearby, and leaps over what lies between when there is one far off. This stops at
/// every row, and moves the page by half its height where there is nothing but text.
@MainActor
final class RemoteScroller: NSObject {
  /// A list that is lower than this part of the window is one of many things on the page.
  private static let smallListShare: CGFloat = 0.4

  private let history: FocusHistory = FocusHistory()

  override init() {
    super.init()
    let center = NotificationCenter.default
    center.addObserver(
      self,
      selector: #selector(focusStayed),
      name: UIFocusSystem.movementDidFailNotification,
      object: nil
    )
    center.addObserver(
      self,
      selector: #selector(focusMoved),
      name: UIFocusSystem.didUpdateNotification,
      object: nil
    )
  }

  /// The system found nothing in this direction.
  @objc
  private func focusStayed(_ notification: Notification) {
    guard
      let context = notification.focusContext,
      let focused = context.previouslyFocusedView,
      !focused.trapsFocus(context.focusHeading)
    else { return }
    let heading = context.focusHeading
    if let move = VerticalMove(heading) {
      scroll(move, from: focused)
    } else {
      enterPage(from: focused, heading: heading)
    }
  }

  @objc
  private func focusMoved(_ notification: Notification) {
    guard let context = notification.focusContext else { return }
    if let successor = history.follow(context) {
      return passFocus(from: context.nextFocusedView, to: successor)
    }

    let previous = context.previouslyFocusedView
    if let step = FocusStep(context) {
      let skipped = previous is ReadingPlace ? nil : step.skippedView
      if step.isLeap(to: skipped ?? step.next) { return scroll(step.move, from: step.previous) }
      if let skipped { return focusSoon(skipped) }
    }
    if let place = previous as? ReadingPlace { place.removeFromSuperview() }
  }

  private func scroll(_ move: VerticalMove, from focused: UIView) {
    for list in focused.scrollViewsAround {
      let start = focused is ReadingPlace ? nil : focused.frame(in: list)
      let offset = list.nextOffset(move)
      let top = offset ?? list.contentOffset.y
      let bottom = top + list.bounds.height
      let next = list.nextFocusableView(move, from: start, top: top, bottom: bottom)
      // The remote would go round and round in a small list, and never get past it.
      let isSmall = list.bounds.height < (list.window?.bounds.height ?? 0) * Self.smallListShare
      if next == nil && (offset == nil || isSmall) { continue }

      let staysInSight = start.map { top <= $0.minY && $0.maxY <= bottom } ?? false
      // The system still has to finish its own move, which would undo this one.
      DispatchQueue.main.async {
        let sight = CGRect(origin: CGPoint(x: list.bounds.minX, y: top), size: list.bounds.size)
        list.setContentOffset(sight.origin, animated: true)
        if let next {
          next.takeFocus()
        } else if staysInSight {
          focused.takeFocus()
        } else {
          ReadingPlace.show(in: list, at: sight).takeFocus()
        }
      }
      return
    }
  }

  /// Goes to the page beside a menu when the page shows no button at the moment.
  private func enterPage(from focused: UIView, heading: UIFocusHeading) {
    guard heading == .left || heading == .right, let screen = focused.screenView else { return }
    let start = focused.frame(in: screen)
    let page = screen.outermostScrollViews
      .filter {
        let frame = $0.frame(in: screen)
        return heading == .right ? frame.minX >= start.maxX - 1 : frame.maxX <= start.minX + 1
      }
      .max { $0.bounds.width * $0.bounds.height < $1.bounds.width * $1.bounds.height }
    guard let page, page.bounds.height > screen.bounds.height / 2 else { return }

    // With a button in sight, it is a slider that keeps the arrows to itself.
    let hasButtonInSight = page.focusableViews.contains {
      page.bounds.intersects($0.frame(in: page))
    }
    if !hasButtonInSight { focusSoon(ReadingPlace.show(in: page, at: page.bounds)) }
  }

  /// Entering a list scrolls it. One that the focus only passes through stays where it was.
  private func passFocus(from passed: UIView?, to successor: UIView) {
    let lists = (passed?.scrollViewsAround ?? []).filter { !successor.isDescendant(of: $0) }
    let places = lists.map { (list: $0, offset: $0.contentOffset) }
    DispatchQueue.main.async {
      successor.takeFocus()
      for place in places { place.list.setContentOffset(place.offset, animated: false) }
    }
  }

  private func focusSoon(_ view: UIView) {
    DispatchQueue.main.async { view.takeFocus() }
  }
}
#endif
