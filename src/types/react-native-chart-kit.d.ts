// TypeScript module declaration for react-native-chart-kit
// This allows usage of the library without type errors.
declare module 'react-native-chart-kit' {
  import * as React from 'react';
  import { ViewStyle, TextStyle } from 'react-native';

  export interface ChartConfig {
    backgroundColor?: string;
    backgroundGradientFrom?: string;
    backgroundGradientTo?: string;
    color?: (opacity: number) => string;
    labelColor?: (opacity: number) => string;
    strokeWidth?: number;
    barPercentage?: number;
    useShadowColorFromDataset?: boolean;
    propsForBackgroundLines?: object;
    propsForLabels?: object;
    propsForDots?: object;
    decimalPlaces?: number;
    style?: ViewStyle;
    formatYLabel?: (yValue: string) => string;
    formatXLabel?: (xValue: string) => string;
    propsForHorizontalLabels?: object;
    propsForVerticalLabels?: object;
  }

  export interface ProgressChartData {
    labels?: string[];
    data: number[];
  }

  export interface ProgressChartProps {
    data: ProgressChartData;
    width: number;
    height: number;
    strokeWidth?: number;
    radius?: number;
    chartConfig: ChartConfig;
    hideLegend?: boolean;
    style?: ViewStyle;
    textStyle?: TextStyle;
    accessibilityLabel?: string;
  }

  export class ProgressChart extends React.Component<ProgressChartProps> {}

  export interface LineChartData {
    labels: string[];
    datasets: Array<{
      data: number[];
      color?: (opacity: number) => string;
      strokeWidth?: number;
    }>;
  }

  export interface LineChartProps {
    data: LineChartData;
    width: number;
    height: number;
    chartConfig: ChartConfig;
    bezier?: boolean;
    style?: ViewStyle;
    fromZero?: boolean;
    segments?: number;
    formatYLabel?: (yValue: string) => string;
    formatXLabel?: (xValue: string) => string;
    decorator?: () => React.ReactNode;
    onDataPointClick?: (data: any) => void;
    yLabelsOffset?: number;
    xLabelsOffset?: number;
    renderDotContent?: (data: any) => React.ReactNode;
    getDotColor?: (data: any) => string;
    verticalLabelRotation?: number;
    horizontalLabelRotation?: number;
    withShadow?: boolean;
    withDots?: boolean;
    withInnerLines?: boolean;
    withOuterLines?: boolean;
    withVerticalLines?: boolean;
    withHorizontalLines?: boolean;
    transparent?: boolean;
    accessibilityLabel?: string;
  }

  export class LineChart extends React.Component<LineChartProps> {}

  // Other chart components can be added here as needed
}
