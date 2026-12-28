#import <TargetConditionals.h>

#if TARGET_OS_IOS || TARGET_OS_TV || TARGET_OS_OSX

#if TARGET_OS_OSX
#import <AppKit/AppKit.h>
#else
#import <UIKit/UIKit.h>
#endif

#if SWIFT_PACKAGE
@import EverykitUI;
#elif __has_include(<EverykitUI/EverykitUI-Swift.h>)
#import <EverykitUI/EverykitUI-Swift.h>
#else
#import "EverykitUI-Swift.h"
#endif

@interface EverykitUILoader : NSObject
@end

@implementation EverykitUILoader

// Swift cannot define `+load`, and the window has to be ready before React Native asks for its size.
+ (void)load
{
#if TARGET_OS_TV
  [EverykitAppleTV start];
#elif TARGET_OS_OSX
  [EverykitMac start];
#else
  [EverykitPhone start];
#endif
}

@end

#endif
