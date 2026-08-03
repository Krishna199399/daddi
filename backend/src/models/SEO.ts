import mongoose, { Document, Schema } from 'mongoose';

export interface ISEO extends Document {
  pageSlug: string;
  metaTitle: string;
  metaDesc: string;
  keywords: string[];
  ogImage: string;
}

const SEOSchema = new Schema<ISEO>({
  pageSlug: { type: String, required: true, unique: true },
  metaTitle: { type: String, default: '' },
  metaDesc: { type: String, default: '' },
  keywords: [{ type: String }],
  ogImage: { type: String, default: '' },
}, { timestamps: true });

export default mongoose.model<ISEO>('SEO', SEOSchema);
