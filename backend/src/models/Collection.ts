import mongoose, { Document, Schema } from 'mongoose';

export interface ICollection extends Document {
  name: string;
  slug: string;
  thumbnail: string;
  thumbnailPublicId: string;
  description: string;
  products: mongoose.Types.ObjectId[];
  featured: boolean;
  order: number;
  active: boolean;
}

const CollectionSchema = new Schema<ICollection>({
  name: { type: String, required: true },
  slug: { type: String, required: true, unique: true, lowercase: true },
  thumbnail: { type: String, required: true },
  thumbnailPublicId: { type: String, default: '' },
  description: { type: String, default: '' },
  products: [{ type: Schema.Types.ObjectId, ref: 'Product' }],
  featured: { type: Boolean, default: false },
  order: { type: Number, default: 0 },
  active: { type: Boolean, default: true },
}, { timestamps: true });

export default mongoose.model<ICollection>('Collection', CollectionSchema);
