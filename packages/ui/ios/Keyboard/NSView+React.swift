#if os(macOS)
import AppKit

extension NSView {
  /// React Native exports no types to Swift, so its views are known by their methods.
  private var isReactView: Bool {
    responds(to: Selector(("mountChildComponentView:index:")))
  }

  var isReactField: Bool {
    responds(to: Selector(("textInputDelegate")))
  }

  /// Covers the page, see Modal.macos.tsx.
  private var isModal: Bool {
    let name = "nativeId"
    guard isReactView, responds(to: Selector((name))) else { return false }
    return value(forKey: name) as? String == "EverykitModal"
  }

  /// The modal that covers the others.
  var topModal: NSView? {
    guard !isHidden else { return nil }
    for view in subviews.reversed() {
      if let modal = view.topModal { return modal }
    }
    return isModal ? self : nil
  }

  /// Where the tab key can stop inside this view, in reading order.
  var tabStops: [NSView] {
    subviews.flatMap { (view: NSView) -> [NSView] in
      guard !view.isHidden else { return [] }
      let isStop = (view.isReactView || view.isReactField) && view.canBecomeKeyView
      return (isStop ? [view] : []) + view.tabStops
    }
  }
}
#endif
