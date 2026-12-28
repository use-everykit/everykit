import { useRef, type FC, type Ref } from 'react';
import {
  ScrollView as NativeScrollView,
  StyleSheet,
  type ScrollViewInstance,
  type ScrollViewProps,
} from 'react-native';

import { useIsRtl } from '../theme';
import { useScrollDirection } from './scrollDirection';

interface MacScrollViewProps extends ScrollViewProps {
  readonly ref?: Ref<ScrollViewInstance>;
}

const ScrollView: FC<MacScrollViewProps> = ({
  ref,
  style,
  contentContainerStyle,
  onContentSizeChange,
  ...props
}) => {
  const view = useRef<ScrollViewInstance>(null);
  const hasStarted = useRef<boolean>(false);
  const direction = useScrollDirection();
  const startsRight = useIsRtl() && props.horizontal === true;

  return (
    <NativeScrollView
      {...props}
      ref={(node) => {
        view.current = node;
        if (typeof ref === 'function') ref(node);
        else if (ref) ref.current = node;
      }}
      onContentSizeChange={(width, height) => {
        if (startsRight && !hasStarted.current) view.current?.scrollToEnd({ animated: false });
        hasStarted.current = true;
        onContentSizeChange?.(width, height);
      }}
      style={[style, direction.style]}
      contentContainerStyle={[
        startsRight && styles.fromTheRight,
        contentContainerStyle,
        direction.contentContainerStyle,
      ]}
    />
  );
};

const styles = StyleSheet.create({
  // The frame goes from left to right, so a short row would stay on the left.
  fromTheRight: { flexGrow: 1 },
});

export { ScrollView, type ScrollViewProps };
