// Exercise Library API endpoints (Express)
import * as express from 'express';
import { Request, Response } from 'express';
const router = express.Router();

// GET /exercises - list all exercises
router.get('/', async (req: Request, res: Response) => {
  // TODO: Fetch all exercises from DB
  res.json([]);
});

// POST /exercises - create new exercise
router.post('/', async (req: Request, res: Response) => {
  // TODO: Add new exercise to DB
  res.status(201).json({});
});

// PATCH /exercises/:id - update exercise
router.patch('/:id', async (req: Request, res: Response) => {
  // TODO: Update exercise in DB
  res.json({});
});

// DELETE /exercises/:id - delete exercise
router.delete('/:id', async (req: Request, res: Response) => {
  // TODO: Delete exercise from DB
  res.status(204).send();
});

export default router;
