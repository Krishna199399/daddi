import mongoose, { Document, Schema } from 'mongoose';

export interface IProduct extends Document {
  name: string;
  category: mongoose.Types.ObjectId;
  images: { url: string; publicId: string }[];
  description: string;
  whatsappMessage: string;
  featured: boolean;
  active: boolean;
  order: number;
  tags: string[];
}

const ProductSchema = new Schema<IProduct>({
  name: { type: String, required: true },
  category: { type: Schema.Types.ObjectId, ref: 'Category', required: true },
  images: [{
    url: { type: String, required: true },
    publicId: { type: String, default: '' },
  }],
  description: { type: String, default: '' },
  whatsappMessage: { type: String, default: 'Hi, I am interested in this jewellery piece.' },
  featured: { type: Boolean, default: false },
  active: { type: Boolean, default: true },
  order: { type: Number, default: 0 },
  tags: [{ type: String }],
}, { timestamps: true });

export default mongoose.model<IProduct>('Product', ProductSchema);
