#if os(tvOS)
import UIKit

/// What every app with the library gets on an Apple TV. Starts by itself, see EverykitUI.m.
@MainActor
@objc(EverykitAppleTV)
public final class AppleTV: NSObject {
  private static let shared: AppleTV = AppleTV()

  private let windowSize: WindowSize = WindowSize()
  private let remoteScroller: RemoteScroller = RemoteScroller()

  @objc
  public static func start() {
    _ = shared
  }
}
#endif
