import * as React from 'react';
import { StyleSheet } from 'react-native';
import {
  GestureDetector,
  GestureHandlerRootView,
  usePanGesture,
} from 'react-native-gesture-handler';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { SafeAreaProvider } from 'react-native-safe-area-context';

function App() {
  return (
    // Remove React.StrictMode to make it work
    <React.StrictMode>
      <SafeAreaProvider>
        <AppContent />
      </SafeAreaProvider>
    </React.StrictMode>
  );
}

function AppContent() {
  const position = useSharedValue(0);

  const panGesture = usePanGesture({
    onUpdate: e => {
      position.value = e.translationX;
    },
    onDeactivate: () => {
      position.value = withTiming(0, { duration: 100 });
    },
  });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: position.value }],
  }));

  return (
    <GestureHandlerRootView style={styles.container}>
      <GestureDetector gesture={panGesture}>
        <Animated.View style={[styles.box, animatedStyle]} />
      </GestureDetector>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  box: {
    width: 100,
    height: 100,
    backgroundColor: 'tomato',
  },
});

export default App;
