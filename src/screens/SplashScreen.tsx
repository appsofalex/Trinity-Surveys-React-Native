import React, { useRef } from 'react';
import { StyleSheet } from 'react-native';
import LottieView from 'lottie-react-native';
import Animated, { useSharedValue, useAnimatedStyle, withTiming, runOnJS } from 'react-native-reanimated';

interface SplashScreenProps {
  onFinish: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onFinish }) => {
  const animationRef = useRef<LottieView>(null);
  const opacity = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      opacity: opacity.value,
    };
  });

  const handleAnimationFinish = (isCancelled: boolean) => {
     opacity.value = withTiming(0, { duration: 500 }, (finished?: boolean) => {
       if (finished) {
         runOnJS(onFinish)();
       }
     });
  };

  return (
    <Animated.View style={[styles.container, animatedStyle]}>
      <LottieView
        autoPlay
        ref={animationRef}
        style={{
          width: 200,
          height: 200,
        }}
        source={require('../../assets/lottie-placeholder.json')}
        loop={false}
        onAnimationFinish={handleAnimationFinish}
      />
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 100,
  },
});
