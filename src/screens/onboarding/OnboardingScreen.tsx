// OnboardingScreen: User onboarding flow
import React from 'react';
import { View, Text, Button } from 'react-native';

export default function OnboardingScreen() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Welcome to Fitness & Wellness Tracker!</Text>
      <Button title="Get Started" onPress={() => {}} />
    </View>
  );
}
