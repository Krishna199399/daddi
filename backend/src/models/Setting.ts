import mongoose, { Document, Schema } from 'mongoose';

export interface ISetting extends Document {
  key: string;
  value: string;
  description: string;
}

const SettingSchema = new Schema<ISetting>({
  key: { type: String, required: true, unique: true },
  value: { type: String, default: '' },
  description: { type: String, default: '' },
}, { timestamps: true });

export default mongoose.model<ISetting>('Setting', SettingSchema);
