// Background sync worker for React Native
import { getUser, getWorkouts } from '../db/crud';
import { pushSync, pullSync } from '../api/syncClient';
import { addUser, addWorkout } from '../db/crud';

// Example: Sync all local data to backend, then pull updates
export const runSync = async (userId, lastSyncAt) => {
  // 1. Get local data
  getUser(userId, async (user) => {
    getWorkouts(userId, async (workouts) => {
      // 2. Push local changes to backend
      await pushSync([user], workouts);
      // 3. Pull updates from backend
      const { users, workouts: remoteWorkouts } = await pullSync(lastSyncAt);
      // 4. Update local DB with remote changes
      users.forEach(u => addUser(u, () => {}));
      remoteWorkouts.forEach(w => addWorkout(w, () => {}));
    });
  });
};
