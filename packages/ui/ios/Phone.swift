#if os(iOS)
import UIKit

/// What every app with the library gets on an iPhone and an iPad. Starts by itself, see EverykitUI.m.
@MainActor
@objc(EverykitPhone)
public final class Phone: NSObject {
  private static let shared: Phone = Phone()

  override private init() {
    super.init()
    NotificationCenter.default.addObserver(
      self,
      selector: #selector(windowAppeared),
      name: UIWindow.didBecomeVisibleNotification,
      object: nil
    )
  }

  @objc
  public static func start() {
    _ = shared
  }

  @objc
  private func windowAppeared(_ notification: Notification) {
    guard let window = notification.object as? UIWindow else { return }
    let blockers = window.gestureRecognizers?.filter { $0 is BackSwipeBlocker } ?? []
    if blockers.isEmpty { window.addGestureRecognizer(BackSwipeBlocker()) }
  }
}
#endif
