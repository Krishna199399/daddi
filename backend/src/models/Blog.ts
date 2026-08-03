import mongoose, { Document, Schema } from 'mongoose';

export interface IBlog extends Document {
  title: string;
  slug: string;
  contentHtml: string;
  excerpt: string;
  thumbnail: string;
  thumbnailPublicId: string;
  author: string;
  tags: string[];
  published: boolean;
  publishedAt: Date;
  metaTitle: string;
  metaDesc: string;
}

const BlogSchema = new Schema<IBlog>({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true, lowercase: true },
  contentHtml: { type: String, required: true },
  excerpt: { type: String, default: '' },
  thumbnail: { type: String, default: '' },
  thumbnailPublicId: { type: String, default: '' },
  author: { type: String, default: 'Daddi Jewellers' },
  tags: [{ type: String }],
  published: { type: Boolean, default: false },
  publishedAt: { type: Date },
  metaTitle: { type: String, default: '' },
  metaDesc: { type: String, default: '' },
}, { timestamps: true });

export default mongoose.model<IBlog>('Blog', BlogSchema);
