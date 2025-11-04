// useWearables: React Query hook for wearables API
import { useQuery, useMutation, useQueryClient } from 'react-query';
import axios from 'axios';

export function useWearableData(userId: string) {
  return useQuery(['wearableData', userId], async () => {
    const { data } = await axios.get(`/wearables/data?userId=${userId}`);
    return data;
  });
}

export function useStoreWearableToken() {
  return useMutation((token) => axios.post('/wearables/token', token));
}
