// Zustand store slice for workout state
import create from 'zustand';

interface Workout {
  id: string;
  userId: string;
  templateId?: string;
  type: 'strength' | 'cardio' | 'yoga' | 'mobility';
  date: string;
  durationMinutes: number;
  exercises: any[];
  notes?: string;
  attachments?: string[];
}

interface WorkoutStore {
  workouts: Workout[];
  setWorkouts: (workouts: Workout[]) => void;
  addWorkout: (workout: Workout) => void;
  updateWorkout: (workout: Workout) => void;
  deleteWorkout: (id: string) => void;
}

export const useWorkoutStore = create<WorkoutStore>((set, get) => ({
  workouts: [],
  setWorkouts: (workouts) => set({ workouts }),
  addWorkout: (workout) => set({ workouts: [...get().workouts, workout] }),
  updateWorkout: (workout) => set({ workouts: get().workouts.map(w => w.id === workout.id ? workout : w) }),
  deleteWorkout: (id) => set({ workouts: get().workouts.filter(w => w.id !== id) }),
}));
