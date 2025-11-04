// Integration test for useWorkouts hook
import React from 'react';
import { renderHook } from '@testing-library/react-hooks';
import { QueryClient, QueryClientProvider } from 'react-query';
import { useWorkouts } from '../../src/api/hooks/useWorkouts';

describe('useWorkouts', () => {
  it('fetches workouts for user', async () => {
    const queryClient = new QueryClient();
    const wrapper = ({ children }: { children?: React.ReactNode }) => {
      return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
    };
    const { result, waitFor } = renderHook(() => useWorkouts('u1'), { wrapper });
    await waitFor(() => result.current.isSuccess);
    expect(Array.isArray(result.current.data)).toBe(true);
  });
});
