#if os(macOS)
import AppKit

/// What every app with the library gets on a Mac. Starts by itself, see EverykitUI.m.
@MainActor
@objc(EverykitMac)
public final class Mac: NSObject {
  private static let shared: Mac = Mac()

  private let keyMonitor: KeyMonitor = KeyMonitor()
  private let wheelMonitor: WheelMonitor = WheelMonitor()
  private let voiceOverActions: VoiceOverActions = VoiceOverActions()

  @objc
  public static func start() {
    _ = shared
  }
}
#endif
