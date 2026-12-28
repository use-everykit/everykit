#if os(iOS)
import UIKit
import UIKit.UIGestureRecognizerSubclass

#if SWIFT_PACKAGE
import EverykitUIViews
#endif

/// Since iOS 26 a swipe from anywhere on the page goes back, which takes the finger away from a
/// slider. This wins from such a swipe when it starts in a view that uses sideways drags itself.
final class BackSwipeBlocker: UIGestureRecognizer {
  init() {
    super.init(target: nil, action: nil)
    cancelsTouchesInView = false
    delaysTouchesEnded = false
  }

  override func touchesBegan(_ touches: Set<UITouch>, with event: UIEvent) {
    guard state == .possible else { return }
    let touched = touches.first?.view
    let isInDragArea = sequence(first: touched, next: { $0?.superview })
      .contains { $0?.isDragArea ?? false }
    state = isInDragArea ? .began : .failed
  }

  override func touchesMoved(_ touches: Set<UITouch>, with event: UIEvent) {
    state = .changed
  }

  override func touchesEnded(_ touches: Set<UITouch>, with event: UIEvent) {
    finish(event, as: .ended)
  }

  override func touchesCancelled(_ touches: Set<UITouch>, with event: UIEvent) {
    finish(event, as: .cancelled)
  }

  /// Only stops pans outside scroll views, so scrolling and React Native's touches keep working.
  override func canPrevent(_ other: UIGestureRecognizer) -> Bool {
    other is UIPanGestureRecognizer && !(other.view is UIScrollView)
  }

  override func canBePrevented(by other: UIGestureRecognizer) -> Bool {
    false
  }

  private func finish(_ event: UIEvent, as end: UIGestureRecognizer.State) {
    let fingers = event.touches(for: self) ?? []
    if fingers.allSatisfy({ $0.phase == .ended || $0.phase == .cancelled }) { state = end }
  }
}
#endif
