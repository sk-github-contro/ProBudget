// useTimeline: React Query hook for timeline API
import { useQuery } from 'react-query';
import axios from 'axios';

export function useTimeline(userId: string) {
  return useQuery(['timeline', userId], async () => {
    const { data } = await axios.get(`/timeline?userId=${userId}`);
    return data;
  });
}
