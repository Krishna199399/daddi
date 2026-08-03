import mongoose, { Document, Schema } from 'mongoose';

export interface ISocial extends Document {
  platform: string;
  url: string;
  icon: string;
  active: boolean;
  order: number;
}

const SocialSchema = new Schema<ISocial>({
  platform: { type: String, required: true },
  url: { type: String, required: true },
  icon: { type: String, default: '' },
  active: { type: Boolean, default: true },
  order: { type: Number, default: 0 },
}, { timestamps: true });

export default mongoose.model<ISocial>('Social', SocialSchema);
