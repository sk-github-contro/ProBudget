// Progress Charts API endpoints (Express)
import express, { Request, Response } from 'express';
const router = express.Router();

// GET /charts/weight?userId=&from=&to=
router.get('/weight', async (req: Request, res: Response) => {
  // TODO: Fetch weight history for user
  res.json([]);
});

// GET /charts/bodyFat?userId=&from=&to=
router.get('/bodyFat', async (req: Request, res: Response) => {
  // TODO: Fetch body fat history for user
  res.json([]);
});

// GET /charts/prs?userId=&exerciseId=
router.get('/prs', async (req: Request, res: Response) => {
  // TODO: Fetch personal records for user/exercise
  res.json([]);
});

export default router;
