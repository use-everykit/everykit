#import <TargetConditionals.h>

#if TARGET_OS_IOS

#import <UIKit/UIKit.h>

NS_ASSUME_NONNULL_BEGIN

@interface UIView (DragArea)

/// Whether the view uses sideways drags itself, as a slider does. See dragArea.ts.
@property(nonatomic, readonly) BOOL everykit_isDragArea NS_SWIFT_NAME(isDragArea);

@end

NS_ASSUME_NONNULL_END

#endif
