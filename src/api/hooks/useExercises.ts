// useExercises: React Query hook for exercises API
import { useQuery, useMutation, useQueryClient } from 'react-query';
import axios from 'axios';

export function useExercises() {
  return useQuery('exercises', async () => {
    const { data } = await axios.get('/exercises');
    return data;
  });
}

export function useAddExercise() {
  const queryClient = useQueryClient();
  return useMutation(
    (exercise) => axios.post('/exercises', exercise),
    {
      onSuccess: () => queryClient.invalidateQueries('exercises'),
    }
  );
}
