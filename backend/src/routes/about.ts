import { Router, Request, Response } from 'express';
import mongoose from 'mongoose';
import About from '../models/About';
import { protect } from '../middleware/auth';

const router = Router();

// GET about (singleton)
router.get('/', async (req: Request, res: Response) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.json({ success: true, data: null });
    }
    let about = await About.findOne();
    if (!about) about = await About.create({ storyHtml: '', stats: [], teamPhotos: [] });
    res.json({ success: true, data: about });
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// PUT update about (singleton upsert)
router.put('/', protect, async (req: Request, res: Response) => {
  try {
    let about = await About.findOne();
    if (!about) {
      about = await About.create(req.body);
    } else {
      Object.assign(about, req.body);
      await about.save();
    }
    res.json({ success: true, data: about });
  } catch (err: any) {
    res.status(400).json({ success: false, message: err.message });
  }
});

export default router;
