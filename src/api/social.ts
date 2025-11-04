// Social Feed API endpoints (Express)
import express, { Request, Response } from 'express';
const router = express.Router();

// GET /feed - paginated social feed
router.get('/feed', async (req: Request, res: Response) => {
  // TODO: Fetch social feed items from DB
  res.json([]);
});

// POST /feed/:id/like - like a feed item
router.post('/feed/:id/like', async (req: Request, res: Response) => {
  // TODO: Like a feed item
  res.status(200).json({});
});

// POST /feed/:id/comment - comment on a feed item
router.post('/feed/:id/comment', async (req: Request, res: Response) => {
  // TODO: Add comment to feed item
  res.status(201).json({});
});

export default router;
