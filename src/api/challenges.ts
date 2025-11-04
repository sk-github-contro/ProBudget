// Friend Challenges API endpoints (Express)
import express, { Request, Response } from 'express';
const router = express.Router();

// POST /challenges/start - start a friend challenge
router.post('/start', async (req: Request, res: Response) => {
  // TODO: Start a challenge between friends
  res.status(201).json({});
});

// POST /challenges/:id/accept - accept challenge
router.post('/:id/accept', async (req: Request, res: Response) => {
  // TODO: Accept challenge
  res.status(200).json({});
});

// POST /challenges/:id/complete - complete challenge
router.post('/:id/complete', async (req: Request, res: Response) => {
  // TODO: Complete challenge
  res.status(200).json({});
});

export default router;
