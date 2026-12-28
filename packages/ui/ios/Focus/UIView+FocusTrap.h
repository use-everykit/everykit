#import <TargetConditionals.h>

#if TARGET_OS_TV

#import <UIKit/UIKit.h>

NS_ASSUME_NONNULL_BEGIN

@interface UIView (FocusTrap)

/// Whether the view uses this arrow itself, as a slider does.
- (BOOL)everykit_trapsFocus:(UIFocusHeading)heading NS_SWIFT_NAME(trapsFocus(_:));

@end

NS_ASSUME_NONNULL_END

#endif
