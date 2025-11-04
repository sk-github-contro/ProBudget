// Notifications API endpoints (Express)
import express, { Request, Response } from 'express';
const router = express.Router();

// POST /notifications/send - send push notification
router.post('/send', async (req: Request, res: Response) => {
  // TODO: Trigger push notification (FCM/APNs)
  res.status(200).json({});
});

// POST /notifications/schedule - schedule local notification
router.post('/schedule', async (req: Request, res: Response) => {
  // TODO: Schedule local notification
  res.status(201).json({});
});

export default router;
