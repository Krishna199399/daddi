import mongoose, { Document, Schema } from 'mongoose';

interface IHours { day: string; hours: string; }

export interface IStore extends Document {
  name: string;
  address: string;
  phone: string[];
  mapEmbed: string;
  hours: IHours[];
  active: boolean;
  order: number;
  image: string;
}

const StoreSchema = new Schema<IStore>({
  name: { type: String, required: true },
  address: { type: String, required: true },
  phone: [{ type: String }],
  mapEmbed: { type: String, default: '' },
  hours: [{
    day: { type: String },
    hours: { type: String },
  }],
  active: { type: Boolean, default: true },
  order: { type: Number, default: 0 },
  image: { type: String, default: '' },
}, { timestamps: true });

export default mongoose.model<IStore>('Store', StoreSchema);
