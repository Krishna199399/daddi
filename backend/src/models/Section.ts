import mongoose, { Document, Schema } from 'mongoose';

export interface ISection extends Document {
  slug: string;
  label: string;
  enabled: boolean;
  order: number;
}

const SectionSchema = new Schema<ISection>({
  slug: { type: String, required: true, unique: true },
  label: { type: String, required: true },
  enabled: { type: Boolean, default: true },
  order: { type: Number, default: 0 },
}, { timestamps: true });

export default mongoose.model<ISection>('Section', SectionSchema);
