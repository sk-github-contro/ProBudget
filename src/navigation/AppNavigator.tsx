import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from '@screens/home/HomeScreen';
import AchievementsScreen from '@screens/achievements/AchievementsScreen';
import LiveWorkoutScreen from '@screens/liveWorkout/LiveWorkoutScreen';
import LeaderboardScreen from '@screens/leaderboard/LeaderboardScreen';
import ChallengesScreen from '@screens/challenges/ChallengesScreen';
import WorkoutScreenDefault from '@screens/workout/WorkoutScreen';
import SocialScreenDefault from '@screens/social/SocialScreen';
import AuthScreen from '@screens/auth/AuthScreen';
import ProfileScreen from '@screens/profile/ProfileScreen';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';
import OnboardingScreen from '@screens/onboarding/OnboardingScreen';

const Stack = createNativeStackNavigator();

const Tab = createBottomTabNavigator();

function AnimatedScreenWrapper({ children }: { children: React.ReactNode }) {
  return (
    <Animated.View
      entering={FadeIn}
      exiting={FadeOut}
      style={{ flex: 1 }}
    >
      {children}
    </Animated.View>
  );
}

function MainTabs() {
  const WorkoutScreen = WorkoutScreenDefault();
  const SocialScreen = SocialScreenDefault();

  return (
    <Tab.Navigator>
      <Tab.Screen name="Home" component={(props: any) => <AnimatedScreenWrapper><HomeScreen {...props} /></AnimatedScreenWrapper>} />
      <Tab.Screen name="Workout" component={(props: any) => <AnimatedScreenWrapper><WorkoutScreen {...props} /></AnimatedScreenWrapper>} />
      <Tab.Screen name="LiveWorkout" component={(props: any) => <AnimatedScreenWrapper><LiveWorkoutScreen {...props} /></AnimatedScreenWrapper>} />
      <Tab.Screen name="Achievements" component={(props: any) => <AnimatedScreenWrapper><AchievementsScreen {...props} /></AnimatedScreenWrapper>} />
      <Tab.Screen name="Leaderboard" component={(props: any) => <AnimatedScreenWrapper><LeaderboardScreen {...props} /></AnimatedScreenWrapper>} />
      <Tab.Screen name="Challenges" component={(props: any) => <AnimatedScreenWrapper><ChallengesScreen {...props} /></AnimatedScreenWrapper>} />
      <Tab.Screen name="Social" component={(props: any) => <AnimatedScreenWrapper><SocialScreen {...props} /></AnimatedScreenWrapper>} />
      <Tab.Screen name="Profile" component={(props: any) => <AnimatedScreenWrapper><ProfileScreen {...props} /></AnimatedScreenWrapper>} />
    </Tab.Navigator>
  );
}

const AppNavigator = () => (
  <NavigationContainer>
    <Stack.Navigator>
      <Stack.Screen name="Auth" component={AuthScreen} options={{ headerShown: false }} />
      <Stack.Screen name="Onboarding" component={OnboardingScreen} options={{ headerShown: false }} />
      <Stack.Screen name="Main" component={MainTabs} options={{ headerShown: false }} />
    </Stack.Navigator>
  </NavigationContainer>
);

export default AppNavigator;
