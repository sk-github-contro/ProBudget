// ChallengesScreen: Friend challenges
import React from 'react';
import { ActivityIndicator } from 'react-native';
import { useUserStore } from '../../store/useUserStore';
import { useQuery } from 'react-query';
import axios from 'axios';
import { View, Text, FlatList } from 'react-native';

export default function ChallengesScreen() {
  const user = useUserStore((state) => state.user);
  const { data, isLoading, error } = useQuery(['challenges', user?.id], async () => {
    const { data } = await axios.get(`/challenges?userId=${user?.id}`);
    return data;
  });

  if (isLoading) {
    return <ActivityIndicator size="large" style={{ flex: 1 }} />;
  }
  if (error) {
    return <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}><Text>Error loading challenges</Text></View>;
  }

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold' }}>Friend Challenges</Text>
      <FlatList
        data={data || []}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={{ padding: 12, borderBottomWidth: 1, borderColor: '#eee' }}>
            <Text>{item.title}</Text>
            <Text>Status: {item.status}</Text>
          </View>
        )}
      />
    </View>
  );
}
