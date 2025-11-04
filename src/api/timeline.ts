// Activity Timeline & History API endpoints (Express)
import * as express from 'express';
import { Request, Response } from 'express';
const router = express.Router();

// GET /timeline?userId=&from=&to=&limit=&cursor=
router.get('/', async (req: Request, res: Response) => {
  // TODO: Fetch timeline items from DB
  res.json([]);
});

// POST /timeline - add timeline item (e.g., workout, achievement)
router.post('/', async (req: Request, res: Response) => {
  // TODO: Add new timeline item to DB
  res.status(201).json({});
});

export default router;
