// Sample Node.js Express backend sync endpoints for DynamoDB
import express from 'express';
import { saveUsers, saveWorkouts, getUpdates } from './dynamodb';
const router = express.Router();

// POST /sync/push - receive batch of local changes from client
router.post('/sync/push', async (req, res) => {
  const { users = [], workouts = [] } = req.body;
  try {
    if (users.length) await saveUsers(users);
    if (workouts.length) await saveWorkouts(workouts);
    res.json({ status: 'success', saved: { users: users.length, workouts: workouts.length } });
  } catch (err) {
    res.status(500).json({ status: 'error', error: err.message });
  }
});

// GET /sync/pull?since=timestamp - send server changes to client
router.get('/sync/pull', async (req, res) => {
  const { since } = req.query;
  try {
    const users = await getUpdates('Users', since);
    const workouts = await getUpdates('Workouts', since);
    res.json({ users, workouts });
  } catch (err) {
    res.status(500).json({ status: 'error', error: err.message });
  }
});

export default router;
