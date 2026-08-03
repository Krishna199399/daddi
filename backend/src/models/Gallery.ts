import mongoose, { Document, Schema } from 'mongoose';

export interface IGalleryItem extends Document {
  image: string;
  imagePublicId: string;
  caption: string;
  category: string;
  order: number;
  active: boolean;
}

const GallerySchema = new Schema<IGalleryItem>({
  image: { type: String, required: true },
  imagePublicId: { type: String, default: '' },
  caption: { type: String, default: '' },
  category: { type: String, default: 'general' },
  order: { type: Number, default: 0 },
  active: { type: Boolean, default: true },
}, { timestamps: true });

export default mongoose.model<IGalleryItem>('Gallery', GallerySchema);
