import React from 'react';
import { View, Text, Button } from 'react-native';
import ProgressChart from '../../components/charts/ProgressChart';

const mockProgressData = [0.2, 0.5, 0.7, 0.9, 1.0];
const mockProgressLabels = ['Jan', 'Feb', 'Mar', 'Apr', 'May'];

const HomeScreen = ({ navigation }: any) => (
  <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
    <Text style={{ fontSize: 24, fontWeight: 'bold' }}>Home</Text>
    <ProgressChart
      data={mockProgressData}
      labels={mockProgressLabels}
      title="Your Progress"
    />
    <Button title="Go to Workout" onPress={() => navigation.navigate('Workout')} />
    <Button title="Go to Profile" onPress={() => navigation.navigate('Profile')} />
    <Button title="Go to Social" onPress={() => navigation.navigate('Social')} />
  </View>
);

export default HomeScreen;
