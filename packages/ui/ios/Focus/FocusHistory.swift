#if os(tvOS)
import React
import UIKit

/// Where the focus was last, on the page and in every dialog above it. A button may go when it is
/// pressed, and an Apple TV would then start at the top of the screen again.
@MainActor
final class FocusHistory {
  private var spots: [FocusSpot] = []
  private weak var root: (UIView & RCTTVFocusRoot)?

  /// Gives the view that should have the focus instead, if the system had to choose one itself.
  func follow(_ context: UIFocusUpdateContext) -> UIView? {
    guard let next = context.nextFocusedView else {
      root?.reactPreferredFocusedView = nil
      return nil
    }
    if let missed = missedRequest(before: next, in: context) { return missed }

    let isRequested = isRequested(next, in: context)
    // From here on, only a new request can name another view.
    root = next.focusRoot
    root?.reactPreferredFocusedView = next

    spots.removeAll { !$0.isOnScreen }
    let index = spots.firstIndex { $0.isOnSameScreen(as: next) }
    if let index, !isRequested, let successor = spots[index].successor(in: context) {
      return successor
    }
    if let spot = FocusSpot(next) {
      if let index { spots.remove(at: index) }
      spots.append(spot)
    }
    return nil
  }

  /// What the page asked for while the keyboard was still closing. The system then goes back to
  /// where it was.
  private func missedRequest(before next: UIView, in context: UIFocusUpdateContext) -> UIView? {
    guard
      let root = next.focusRoot,
      root !== context.previouslyFocusedView?.focusRoot,
      let requested = root.reactPreferredFocusedView,
      requested !== next,
      requested.canBecomeFocused,
      requested.isDescendant(of: root),
      !spots.contains(where: { $0.view === requested })
    else { return nil }
    return requested
  }

  /// Whether the page asked for this view. React Native uses views again, so the one that had the
  /// focus may be back as something else, and is still the preferred one.
  private func isRequested(_ view: UIView, in context: UIFocusUpdateContext) -> Bool {
    guard view.focusRoot?.reactPreferredFocusedView === view else { return false }
    return context.previouslyFocusedView == nil || !spots.contains { $0.view === view }
  }
}
#endif
