import React from 'react';
import { FlatList, ActivityIndicator } from 'react-native';
import { useWorkouts } from '../../api/hooks/useWorkouts';
import { useUserStore } from '../../store/useUserStore';
import { View, Text } from 'react-native';

const WorkoutScreen = () => (
  () => {
    const user = useUserStore((state) => state.user);
    const { data, isLoading, error } = useWorkouts(user?.id || '');

    if (isLoading) {
      return <ActivityIndicator size="large" style={{ flex: 1 }} />;
    }
    if (error) {
      return <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}><Text>Error loading workouts</Text></View>;
    }

    return (
      <View style={{ flex: 1, padding: 16 }}>
        <Text style={{ fontSize: 24, fontWeight: 'bold' }}>Workouts</Text>
        <FlatList
          data={data || []}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={{ padding: 12, borderBottomWidth: 1, borderColor: '#eee' }}>
              <Text>{item.type} - {item.date}</Text>
              <Text>{item.durationMinutes} min</Text>
              {item.notes && <Text>{item.notes}</Text>}
            </View>
          )}
        />
      </View>
    );
  }
);

export default WorkoutScreen;
