// useCharts: React Query hook for charts API
import { useQuery } from 'react-query';
import axios from 'axios';

export function useWeightChart(userId: string) {
  return useQuery(['weightChart', userId], async () => {
    const { data } = await axios.get(`/charts/weight?userId=${userId}`);
    return data;
  });
}

export function useBodyFatChart(userId: string) {
  return useQuery(['bodyFatChart', userId], async () => {
    const { data } = await axios.get(`/charts/bodyFat?userId=${userId}`);
    return data;
  });
}
