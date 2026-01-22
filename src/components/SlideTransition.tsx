import React, { useEffect } from 'react';
import { Dimensions, ViewStyle } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSequence,
  withDelay,
  Easing,
  runOnJS,
} from 'react-native-reanimated';

const { width } = Dimensions.get('window');

interface SlideTransitionProps {
  children: React.ReactNode;
  isVisible: boolean;
  direction: 'left' | 'right';
  onExited?: () => void;
  style?: ViewStyle;
}

export const SlideTransition: React.FC<SlideTransitionProps> = ({
  children,
  isVisible,
  direction,
  onExited,
  style,
}) => {
  const translateX = useSharedValue(width);
  const opacity = useSharedValue(0);

  useEffect(() => {
    if (isVisible) {
      // Entering
      translateX.value = direction === 'right' ? width : -width;
      opacity.value = 0;
      
      translateX.value = withTiming(0, {
        duration: 500,
        easing: Easing.out(Easing.exp),
      });
      opacity.value = withTiming(1, { duration: 500 });
    } else {
      // Exiting
      translateX.value = withTiming(direction === 'left' ? -width : width, {
        duration: 500,
        easing: Easing.in(Easing.exp),
      }, (finished) => {
        if (finished && onExited) {
          runOnJS(onExited)();
        }
      });
      opacity.value = withTiming(0, { duration: 500 });
    }
  }, [isVisible, direction]);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateX: translateX.value }],
      opacity: opacity.value,
    };
  });

  return (
    <Animated.View style={[style, animatedStyle]}>
      {children}
    </Animated.View>
  );
};
