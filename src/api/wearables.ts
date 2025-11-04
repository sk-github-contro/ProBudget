// Wearable Sync API endpoints (Express)
import express, { Request, Response } from 'express';
const router = express.Router();

// POST /wearables/token - store OAuth tokens for HealthKit/GoogleFit
router.post('/token', async (req: Request, res: Response) => {
  // TODO: Store wearable OAuth tokens in DB
  res.status(201).json({});
});

// GET /wearables/data?userId=&from=&to=
router.get('/data', async (req: Request, res: Response) => {
  // TODO: Fetch wearable data for user
  res.json([]);
});

export default router;
