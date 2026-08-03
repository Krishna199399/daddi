import mongoose, { Document, Schema } from 'mongoose';

interface IStat { label: string; value: string; }

export interface IAbout extends Document {
  tagline: string;
  storyHtml: string;
  stats: IStat[];
  teamPhotos: { url: string; publicId: string; caption: string }[];
  updatedAt: Date;
}

const AboutSchema = new Schema<IAbout>({
  tagline: { type: String, default: '125+ Years of Timeless Craftsmanship' },
  storyHtml: { type: String, default: '' },
  stats: [{
    label: { type: String },
    value: { type: String },
  }],
  teamPhotos: [{
    url: { type: String },
    publicId: { type: String, default: '' },
    caption: { type: String, default: '' },
  }],
}, { timestamps: true });

export default mongoose.model<IAbout>('About', AboutSchema);
