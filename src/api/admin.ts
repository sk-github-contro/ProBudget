// Admin API endpoints (Express)
import express, { Request, Response } from 'express';
const router = express.Router();

// GET /admin/users - list all users (admin)
router.get('/users', async (req: Request, res: Response) => {
  // TODO: List all users for admin
  res.json([]);
});

// POST /admin/user/:id/deactivate - deactivate user
router.post('/user/:id/deactivate', async (req: Request, res: Response) => {
  // TODO: Deactivate user account
  res.status(200).json({});
});

// GET /admin/metrics - get app metrics
router.get('/metrics', async (req: Request, res: Response) => {
  // TODO: Return app metrics
  res.json({});
});

export default router;
