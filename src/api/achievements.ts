// Achievements & Streaks API endpoints (Express)
import express, { Request, Response } from 'express';
const router = express.Router();

// GET /achievements?userId=
router.get('/', async (req: Request, res: Response) => {
  // TODO: Fetch achievements for user
  res.json([]);
});

// POST /achievements/:id/claim - claim achievement
router.post('/:id/claim', async (req: Request, res: Response) => {
  // TODO: Claim achievement for user
  res.status(200).json({});
});

// GET /streaks?userId=
router.get('/streaks', async (req: Request, res: Response) => {
  // TODO: Fetch streaks for user
  res.json([]);
});

export default router;
