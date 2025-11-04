// LiveWorkoutScreen: Live workout mode with timer/intervals
import React from 'react';
import { View, Text, Button } from 'react-native';

export default function LiveWorkoutScreen() {
  // TODO: Integrate timer, intervals, audio cues
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ fontSize: 24 }}>Live Workout Mode</Text>
      <Button title="Start Workout" onPress={() => {}} />
    </View>
  );
}
