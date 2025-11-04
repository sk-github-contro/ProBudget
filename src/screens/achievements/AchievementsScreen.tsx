// AchievementsScreen: User achievements and streaks
import React from 'react';
import { ActivityIndicator } from 'react-native';
import { useUserStore } from '../../store/useUserStore';
import { useQuery } from 'react-query';
import axios from 'axios';
import { View, Text, FlatList } from 'react-native';

export default function AchievementsScreen() {
  const user = useUserStore((state) => state.user);
  const { data, isLoading, error } = useQuery(['achievements', user?.id], async () => {
    const { data } = await axios.get(`/achievements?userId=${user?.id}`);
    return data;
  });

  if (isLoading) {
    return <ActivityIndicator size="large" style={{ flex: 1 }} />;
  }
  if (error) {
    return <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}><Text>Error loading achievements</Text></View>;
  }

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold' }}>Achievements & Streaks</Text>
      <FlatList
        data={data || []}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={{ padding: 12, borderBottomWidth: 1, borderColor: '#eee' }}>
            <Text>{item.title}</Text>
            <Text>{item.description}</Text>
            <Text>Streak: {item.streak || 0}</Text>
          </View>
        )}
      />
    </View>
  );
}
