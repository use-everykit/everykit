#import "UIView+FocusTrap.h"

#if TARGET_OS_TV

#import <React/RCTViewComponentView.h>
#import <react/renderer/components/view/ViewProps.h>

using namespace facebook::react;

@implementation UIView (FocusTrap)

// Only C++ can read the props of a view.
- (BOOL)everykit_trapsFocus:(UIFocusHeading)heading
{
  if (![self isKindOfClass:RCTViewComponentView.class]) {
    return NO;
  }
  const auto props = std::dynamic_pointer_cast<const ViewProps>(((RCTViewComponentView *)self).props);
  if (props == nullptr) {
    return NO;
  }

  switch (heading) {
    case UIFocusHeadingUp:
      return props->trapFocusUp;
    case UIFocusHeadingDown:
      return props->trapFocusDown;
    case UIFocusHeadingLeft:
      return props->trapFocusLeft;
    case UIFocusHeadingRight:
      return props->trapFocusRight;
    default:
      return NO;
  }
}

@end

#endif
