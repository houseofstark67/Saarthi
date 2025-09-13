import 'react-native-maps';

declare module 'react-native-maps' {
  interface MapHeatmapProps {
    maxIntensity?: number;
    gradientSmoothing?: number;
  }
}
