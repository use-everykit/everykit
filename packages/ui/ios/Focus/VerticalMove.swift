#if os(tvOS)
import UIKit

/// A step with the up or the down arrow.
enum VerticalMove {
  case up, down

  init?(_ heading: UIFocusHeading) {
    switch heading {
    case .up: self = .up
    case .down: self = .down
    default: return nil
    }
  }
}
#endif
