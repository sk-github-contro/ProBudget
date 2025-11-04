// LeaderboardScreen: Team leaderboards
import React from 'react';
import { ActivityIndicator } from 'react-native';
import { useQuery } from 'react-query';
import axios from 'axios';
import { View, Text, FlatList } from 'react-native';
import ProgressChart from '../../components/charts/ProgressChart';

export default function LeaderboardScreen() {
  const { data, isLoading, error } = useQuery('leaderboard', async () => {
    const { data } = await axios.get('/leaderboard');
    return data;
  });

  // Prepare chart data from leaderboard scores
  const chartData = (data || []).map((item: any) => item.score);
  const chartLabels = (data || []).map((item: any) => item.name);

  if (isLoading) {
    return <ActivityIndicator size="large" style={{ flex: 1 }} />;
  }
  if (error) {
    return <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}><Text>Error loading leaderboard</Text></View>;
  }

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold' }}>Team Leaderboard</Text>
      <ProgressChart
        data={chartData}
        labels={chartLabels}
        title="Leaderboard Scores"
      />
      <FlatList
        data={data || []}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={{ padding: 12, borderBottomWidth: 1, borderColor: '#eee' }}>
            <Text>{item.name}</Text>
            <Text>Score: {item.score}</Text>
          </View>
        )}
      />
    </View>
  );
}
