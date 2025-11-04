// useNotifications: React Query hook for notifications API
import { useMutation } from 'react-query';
import axios from 'axios';

export function useSendNotification() {
  return useMutation((payload) => axios.post('/notifications/send', payload));
}

export function useScheduleNotification() {
  return useMutation((payload) => axios.post('/notifications/schedule', payload));
}
