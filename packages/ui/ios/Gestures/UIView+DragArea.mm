#import "UIView+DragArea.h"

#if TARGET_OS_IOS

#import <React/RCTViewComponentView.h>

static NSString *const kDragAreaID = @"everykit-drag-area";

@implementation UIView (DragArea)

- (BOOL)everykit_isDragArea
{
  return [self isKindOfClass:RCTViewComponentView.class] &&
      [((RCTViewComponentView *)self).nativeId isEqualToString:kDragAreaID];
}

@end

#endif
