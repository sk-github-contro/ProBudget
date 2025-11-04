import React from 'react';
import { SafeAreaView, ScrollView, Text } from 'react-native';
import WorkoutCard from './components/workout/WorkoutCard';

const sampleWorkout = {
  type: 'strength',
  date: '2025-11-04T10:00:00Z',
  durationMinutes: 45,
  notes: 'Felt strong today!',
};

const App = () => (
  <SafeAreaView>
    <ScrollView>
      <Text style={{ fontSize: 24, fontWeight: 'bold', margin: 16 }}>Fitness & Wellness Tracker</Text>
      <WorkoutCard {...sampleWorkout} />
    </ScrollView>
  </SafeAreaView>
);

export default App;
