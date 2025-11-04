// Live Workout Mode API endpoints (Express)
import express, { Request, Response } from 'express';
const router = express.Router();

// POST /liveWorkout/start - start live workout session
router.post('/start', async (req: Request, res: Response) => {
  // TODO: Start live workout session
  res.status(201).json({});
});

// POST /liveWorkout/interval - log interval/timer event
router.post('/interval', async (req: Request, res: Response) => {
  // TODO: Log interval/timer event
  res.status(200).json({});
});

// POST /liveWorkout/end - end live workout session
router.post('/end', async (req: Request, res: Response) => {
  // TODO: End live workout session
  res.status(200).json({});
});

export default router;
