#if os(tvOS)
import UIKit

/// Holds the focus, unseen, while the page shows only text.
final class ReadingPlace: UIView {
  override var canBecomeFocused: Bool { true }

  static func show(in list: UIScrollView, at frame: CGRect) -> ReadingPlace {
    let place = list.subviews.lazy.compactMap { $0 as? ReadingPlace }.first ?? ReadingPlace()
    place.frame = frame
    if place.superview == nil { list.addSubview(place) }
    return place
  }
}
#endif
