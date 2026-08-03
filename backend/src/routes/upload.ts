import { Router, Request, Response } from 'express';
import { protect } from '../middleware/auth';
import { upload, cloudinary } from '../middleware/upload';

const router = Router();

// POST upload single image
router.post('/single', protect, upload.single('image'), (req: Request, res: Response) => {
  if (!req.file) {
    return res.status(400).json({ success: false, message: 'No file uploaded' });
  }
  const file = req.file as any;
  res.json({
    success: true,
    data: {
      url: file.path,
      publicId: file.filename,
    },
  });
});

// POST upload multiple images
router.post('/multiple', protect, upload.array('images', 10), (req: Request, res: Response) => {
  if (!req.files || !Array.isArray(req.files) || req.files.length === 0) {
    return res.status(400).json({ success: false, message: 'No files uploaded' });
  }
  const files = (req.files as any[]).map((f) => ({
    url: f.path,
    publicId: f.filename,
  }));
  res.json({ success: true, data: files });
});

// DELETE image by publicId
router.delete('/:publicId', protect, async (req: Request, res: Response) => {
  try {
    const publicId = decodeURIComponent(req.params['publicId'] as string);
    await cloudinary.uploader.destroy(publicId);
    res.json({ success: true, message: 'Image deleted' });
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
});

export default router;
