// ProgressChart: Reusable chart component for progress and leaderboard
import React from 'react';
import { View, Text } from 'react-native';
import { LineChart } from 'react-native-chart-kit';

interface ProgressChartProps {
  data: number[];
  labels: string[];
  title?: string;
}

export default function ProgressChart({ data, labels, title }: ProgressChartProps) {
  return (
    <View style={{ marginVertical: 16 }}>
      {title && <Text style={{ fontSize: 18, fontWeight: 'bold', marginBottom: 8 }}>{title}</Text>}
      <LineChart
        data={{ labels, datasets: [{ data }] }}
        width={320}
        height={220}
        chartConfig={{
          backgroundColor: '#fff',
          backgroundGradientFrom: '#fff',
          backgroundGradientTo: '#fff',
          decimalPlaces: 1,
          color: (opacity = 1) => `rgba(0, 122, 255, ${opacity})`,
          labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
        }}
        bezier
        style={{ borderRadius: 8 }}
      />
    </View>
  );
}
