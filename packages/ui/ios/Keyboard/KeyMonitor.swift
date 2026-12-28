#if os(macOS)
import AppKit

/// Sees the keys before the window does.
@MainActor
final class KeyMonitor {
  private let tabOrder: TabOrder = TabOrder()
  private let fieldKeys: FieldKeys = FieldKeys()
  private let modalEscape: ModalEscape = ModalEscape()

  init() {
    NSEvent.addLocalMonitorForEvents(matching: .keyDown) { [weak self] event in
      MainActor.assumeIsolated { self?.takesCurrentKey() ?? false } ? nil : event
    }
  }

  private func takesCurrentKey() -> Bool {
    guard
      let event = NSApp.currentEvent,
      let window = event.window,
      // AppKit already offers command shortcuts to the views and the menu.
      !event.modifierFlags.contains(.command)
    else { return false }
    return fieldKeys.take(event, in: window)
      || tabOrder.take(event, in: window)
      || modalEscape.take(event, in: window)
  }
}
#endif
