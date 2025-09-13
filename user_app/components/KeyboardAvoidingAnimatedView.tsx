import React, { useRef, useEffect, forwardRef } from 'react';
import { Platform, Keyboard, KeyboardAvoidingView, LayoutChangeEvent, ViewStyle, StyleProp } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withTiming } from 'react-native-reanimated';

interface KeyboardAvoidingAnimatedViewProps {
  children: React.ReactNode;
  behavior?: 'padding' | 'height' | 'position';
  keyboardVerticalOffset?: number;
  style?: StyleProp<ViewStyle>;
  contentContainerStyle?: StyleProp<ViewStyle>;
  enabled?: boolean;
  onLayout?: (event: LayoutChangeEvent) => void;
}

const KeyboardAvoidingAnimatedView = forwardRef<Animated.View, KeyboardAvoidingAnimatedViewProps>(
  (props, ref) => {
    const {
      children,
      behavior = Platform.OS === 'ios' ? 'padding' : 'height',
      keyboardVerticalOffset = 0,
      style,
      contentContainerStyle,
      enabled = true,
      onLayout,
      ...leftoverProps
    } = props;

    const animatedViewRef = useRef<{ height: number; y: number }>({ height: 0, y: 0 });
    const initialHeightRef = useRef(0);
    const bottomRef = useRef(0);
    const bottomHeight = useSharedValue(0);

    useEffect(() => {
      if (!enabled) return;

      const onKeyboardShow = (event: any) => {
        const { duration, endCoordinates } = event;
        if (!animatedViewRef.current) return;

        const keyboardY = endCoordinates.screenY - keyboardVerticalOffset;
        const height = Math.max(animatedViewRef.current.y + animatedViewRef.current.height - keyboardY, 0);

        bottomHeight.value = withTiming(height > 0 ? height : 0, { duration: duration > 10 ? duration : 300 });
        bottomRef.current = height;
      };

      const onKeyboardHide = () => {
        bottomHeight.value = withTiming(0, { duration: 300 });
        bottomRef.current = 0;
      };

      Keyboard.addListener('keyboardWillShow', onKeyboardShow);
      Keyboard.addListener('keyboardWillHide', onKeyboardHide);

      return () => {
        Keyboard.removeAllListeners('keyboardWillShow');
        Keyboard.removeAllListeners('keyboardWillHide');
      };
    }, [keyboardVerticalOffset, enabled]);

    const animatedStyle = useAnimatedStyle(() => {
      if (behavior === 'height') {
        return {
          height: initialHeightRef.current - bottomHeight.value,
        };
      }
      if (behavior === 'padding') {
        return { paddingBottom: bottomHeight.value };
      }
      return {};
    });

    const positionAnimatedStyle = useAnimatedStyle(() => ({
      bottom: bottomHeight.value,
    }));

    const handleLayout = (event: LayoutChangeEvent) => {
      const layout = event.nativeEvent.layout;
      animatedViewRef.current = { height: layout.height, y: layout.y };

      if (!initialHeightRef.current) {
        initialHeightRef.current = layout.height;
      }

      if (onLayout) onLayout(event);
    };

    const renderContent = () => {
      if (behavior === 'position') {
        return <Animated.View style={[contentContainerStyle, positionAnimatedStyle]}>{children}</Animated.View>;
      }
      return children;
    };

    if (Platform.OS === 'web') {
      return (
        <KeyboardAvoidingView
          behavior={behavior}
          style={style}
          contentContainerStyle={contentContainerStyle}
          {...leftoverProps}
        >
          {children}
        </KeyboardAvoidingView>
      );
    }

    return (
      <Animated.View ref={ref} style={[style, animatedStyle]} onLayout={handleLayout} {...leftoverProps}>
        {renderContent()}
      </Animated.View>
    );
  }
);

KeyboardAvoidingAnimatedView.displayName = 'KeyboardAvoidingAnimatedView';

export default KeyboardAvoidingAnimatedView;
