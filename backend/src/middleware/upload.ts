import multer from 'multer';
import { CloudinaryStorage } from 'multer-storage-cloudinary';
import cloudinaryV1 from 'cloudinary';

// Use cloudinary v1 (required by multer-storage-cloudinary@4)
cloudinaryV1.v2.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME || '',
  api_key: process.env.CLOUDINARY_API_KEY || '',
  api_secret: process.env.CLOUDINARY_API_SECRET || '',
});

const storage = new CloudinaryStorage({
  cloudinary: cloudinaryV1.v2 as any,
  params: {
    folder: 'daddi-jewellers',
    allowed_formats: ['jpg', 'jpeg', 'png', 'webp', 'gif'],
    transformation: [{ width: 1920, quality: 'auto', fetch_format: 'auto' }],
  } as any,
});

export const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
});

// Also export the configured cloudinary instance for direct use (deletions etc.)
export const cloudinary = cloudinaryV1.v2;
