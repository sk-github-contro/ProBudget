import db from './database';

// User CRUD
export const addUser = (user, callback) => {
  db.transaction(tx => {
    tx.executeSql(
      'INSERT OR REPLACE INTO users (id, name, email, avatarUrl, bio, followersCount, followingCount, units, weeklyGoal) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [user.id, user.name, user.email, user.avatarUrl, user.bio, user.followersCount, user.followingCount, user.settings.units, user.settings.weeklyGoal],
      (_, result) => callback(result),
      (_, error) => { console.error(error); return false; }
    );
  });
};

export const getUser = (id, callback) => {
  db.transaction(tx => {
    tx.executeSql(
      'SELECT * FROM users WHERE id = ?',
      [id],
      (_, { rows }) => callback(rows._array[0]),
      (_, error) => { console.error(error); return false; }
    );
  });
};

export const deleteUser = (id, callback) => {
  db.transaction(tx => {
    tx.executeSql(
      'DELETE FROM users WHERE id = ?',
      [id],
      (_, result) => callback(result),
      (_, error) => { console.error(error); return false; }
    );
  });
};

// Workout CRUD
export const addWorkout = (workout, callback) => {
  db.transaction(tx => {
    tx.executeSql(
      'INSERT OR REPLACE INTO workouts (id, userId, type, date, durationMinutes, notes, attachments) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [workout.id, workout.userId, workout.type, workout.date, workout.durationMinutes, workout.notes, JSON.stringify(workout.attachments)],
      (_, result) => callback(result),
      (_, error) => { console.error(error); return false; }
    );
  });
};

export const getWorkouts = (userId, callback) => {
  db.transaction(tx => {
    tx.executeSql(
      'SELECT * FROM workouts WHERE userId = ?',
      [userId],
      (_, { rows }) => callback(rows._array),
      (_, error) => { console.error(error); return false; }
    );
  });
};

export const deleteWorkout = (id, callback) => {
  db.transaction(tx => {
    tx.executeSql(
      'DELETE FROM workouts WHERE id = ?',
      [id],
      (_, result) => callback(result),
      (_, error) => { console.error(error); return false; }
    );
  });
};
