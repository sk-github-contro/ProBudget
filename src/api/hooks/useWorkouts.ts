// useWorkouts: React Query hook for workouts API
import { useQuery, useMutation, useQueryClient } from 'react-query';
import axios from 'axios';

export function useWorkouts(userId: string) {
  return useQuery(['workouts', userId], async () => {
    const { data } = await axios.get(`/workouts?userId=${userId}`);
    return data;
  });
}

export function useAddWorkout() {
  const queryClient = useQueryClient();
  return useMutation(
    (workout) => axios.post('/workouts', workout),
    {
      onSuccess: () => queryClient.invalidateQueries('workouts'),
    }
  );
}
