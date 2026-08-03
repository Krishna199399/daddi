import { Router, Request, Response } from 'express';
import mongoose from 'mongoose';
import Contact from '../models/Contact';
import { protect } from '../middleware/auth';

const router = Router();

// GET contact (singleton)
router.get('/', async (req: Request, res: Response) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.json({ success: true, data: null });
    }
    let contact = await Contact.findOne();
    if (!contact) contact = await Contact.create({ phones: [], emails: [], address: '', whatsapp: '' });
    res.json({ success: true, data: contact });
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// PUT update contact
router.put('/', protect, async (req: Request, res: Response) => {
  try {
    let contact = await Contact.findOne();
    if (!contact) {
      contact = await Contact.create(req.body);
    } else {
      Object.assign(contact, req.body);
      await contact.save();
    }
    res.json({ success: true, data: contact });
  } catch (err: any) {
    res.status(400).json({ success: false, message: err.message });
  }
});

export default router;
