// useSocial: React Query hook for social feed API
import { useQuery, useMutation, useQueryClient } from 'react-query';
import axios from 'axios';

export function useFeed() {
  return useQuery('feed', async () => {
    const { data } = await axios.get('/feed');
    return data;
  });
}

export function useLikeFeedItem() {
  const queryClient = useQueryClient();
  return useMutation(
    (id: string) => axios.post(`/feed/${id}/like`),
    {
      onSuccess: () => queryClient.invalidateQueries('feed'),
    }
  );
}

export function useCommentFeedItem() {
  const queryClient = useQueryClient();
  return useMutation(
    ({ id, comment }: { id: string; comment: string }) => axios.post(`/feed/${id}/comment`, { comment }),
    {
      onSuccess: () => queryClient.invalidateQueries('feed'),
    }
  );
}
