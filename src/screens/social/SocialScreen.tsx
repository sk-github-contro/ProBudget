import React from 'react';
import { FlatList, ActivityIndicator } from 'react-native';
import { useFeed } from '../../api/hooks/useSocial';
import { View, Text } from 'react-native';

const SocialScreen = () => (
  () => {
    const { data, isLoading, error } = useFeed();

    if (isLoading) {
      return <ActivityIndicator size="large" style={{ flex: 1 }} />;
    }
    if (error) {
      return <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}><Text>Error loading feed</Text></View>;
    }

    return (
      <View style={{ flex: 1, padding: 16 }}>
        <Text style={{ fontSize: 24, fontWeight: 'bold' }}>Social Feed</Text>
        <FlatList
          data={data || []}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={{ padding: 12, borderBottomWidth: 1, borderColor: '#eee' }}>
              <Text>{item.type}</Text>
              <Text>{item.payload}</Text>
              <Text>Likes: {item.likes}</Text>
              <Text>Comments: {item.comments?.length || 0}</Text>
            </View>
          )}
        />
      </View>
    );
  }
);

export default SocialScreen;
