import mongoose, { Document, Schema } from 'mongoose';

export interface IOffer extends Document {
  title: string;
  description: string;
  image: string;
  imagePublicId: string;
  validUntil: Date | null;
  active: boolean;
  order: number;
}

const OfferSchema = new Schema<IOffer>({
  title: { type: String, required: true },
  description: { type: String, default: '' },
  image: { type: String, default: '' },
  imagePublicId: { type: String, default: '' },
  validUntil: { type: Date, default: null },
  active: { type: Boolean, default: true },
  order: { type: Number, default: 0 },
}, { timestamps: true });

export default mongoose.model<IOffer>('Offer', OfferSchema);
