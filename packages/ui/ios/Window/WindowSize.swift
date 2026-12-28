#if os(tvOS)
import UIKit

/// A TV is 1920 points wide, where Android gives it 960. This shows the app twice as large, so that
/// both look the same.
///
/// An app that does this itself sets `EverykitEnlargesWindow` to `NO` in its Info.plist.
@MainActor
final class WindowSize: NSObject {
  private static let setting: String = "EverykitEnlargesWindow"
  private static let scale: CGFloat = 2

  private weak var window: UIWindow?
  private var rootController: NSKeyValueObservation?
  private var keyboardSize: KeyboardSize?

  override init() {
    super.init()
    let isWanted = Bundle.main.object(forInfoDictionaryKey: Self.setting) as? Bool ?? true
    guard isWanted else { return }
    NotificationCenter.default.addObserver(
      self,
      selector: #selector(windowAppeared),
      name: UIWindow.didBecomeVisibleNotification,
      object: nil
    )
  }

  /// The first one is the window of the app. Those of the system and the developer menu come later.
  @objc
  private func windowAppeared(_ notification: Notification) {
    guard
      window == nil,
      let appeared = notification.object as? UIWindow,
      appeared.windowLevel == .normal,
      appeared.transform.isIdentity
    else { return }
    window = appeared
    enlarge(appeared)
  }

  private func enlarge(_ window: UIWindow) {
    window.bounds.size.width /= Self.scale
    window.bounds.size.height /= Self.scale
    window.transform = CGAffineTransform(scaleX: Self.scale, y: Self.scale)

    keyboardSize = KeyboardSize(window: window, scale: Self.scale)
    // An app may show another controller later on, and that one has a safe area of its own.
    rootController = window.observe(\.rootViewController, options: .initial) { window, _ in
      MainActor.assumeIsolated { Self.shrinkSafeArea(of: window) }
    }
  }

  /// The safe area does not grow with the window, so it would be twice as wide.
  private static func shrinkSafeArea(of window: UIWindow) {
    let area = window.safeAreaInsets
    let excess = 1 - 1 / scale
    window.rootViewController?.additionalSafeAreaInsets = UIEdgeInsets(
      top: -area.top * excess,
      left: -area.left * excess,
      bottom: -area.bottom * excess,
      right: -area.right * excess
    )
  }
}
#endif
