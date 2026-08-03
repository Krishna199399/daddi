import mongoose, { Document, Schema } from 'mongoose';

export interface IBanner extends Document {
  title: string;
  subtitle: string;
  image: string;
  imagePublicId: string;
  ctaText: string;
  ctaLink: string;
  order: number;
  active: boolean;
}

const BannerSchema = new Schema<IBanner>({
  title: { type: String, required: true },
  subtitle: { type: String, default: '' },
  image: { type: String, required: true },
  imagePublicId: { type: String, default: '' },
  ctaText: { type: String, default: 'Explore Now' },
  ctaLink: { type: String, default: '#collections' },
  order: { type: Number, default: 0 },
  active: { type: Boolean, default: true },
}, { timestamps: true });

export default mongoose.model<IBanner>('Banner', BannerSchema);
