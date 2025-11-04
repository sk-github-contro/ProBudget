import * as SQLite from 'expo-sqlite';

const db = SQLite.openDatabase('fitness.db');

export const initDB = () => {
  db.transaction(tx => {
    tx.executeSql(
      `CREATE TABLE IF NOT EXISTS users (
        id TEXT PRIMARY KEY NOT NULL,
        name TEXT,
        email TEXT,
        avatarUrl TEXT,
        bio TEXT,
        followersCount INTEGER,
        followingCount INTEGER,
        units TEXT,
        weeklyGoal INTEGER
      );`
    );
    tx.executeSql(
      `CREATE TABLE IF NOT EXISTS workouts (
        id TEXT PRIMARY KEY NOT NULL,
        userId TEXT,
        type TEXT,
        date TEXT,
        durationMinutes INTEGER,
        notes TEXT,
        attachments TEXT
      );`
    );
  });
};

export default db;
