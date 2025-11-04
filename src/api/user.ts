// Sample user API for backend
import express from 'express';
const router = express.Router();

// GET /users/:id
router.get('/users/:id', async (req, res) => {
  // TODO: Fetch user from DB
  res.json({ id: req.params.id, name: 'Sample User' });
});

// PATCH /users/:id
router.patch('/users/:id', async (req, res) => {
  // TODO: Update user in DB
  res.json({ status: 'success' });
});

export default router;
