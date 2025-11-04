// Example API route (Node + TypeScript, Express style)
import express from 'express';
const router = express.Router();

// GET /workouts?userId=&from=&to=&limit=&cursor=
router.get('/workouts', (req, res) => {
  // Example: fetch workouts from DB
  res.json([
    {
      id: '1',
      userId: req.query.userId,
      type: 'strength',
      date: '2025-11-04T10:00:00Z',
      durationMinutes: 45,
      exercises: [],
      notes: 'Sample workout',
    },
  ]);
});

export default router;
