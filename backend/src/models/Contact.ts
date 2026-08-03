import mongoose, { Document, Schema } from 'mongoose';

export interface IContact extends Document {
  phones: string[];
  emails: string[];
  address: string;
  whatsapp: string;
  whatsappMessage: string;
}

const ContactSchema = new Schema<IContact>({
  phones: [{ type: String }],
  emails: [{ type: String }],
  address: { type: String, default: '' },
  whatsapp: { type: String, default: '' },
  whatsappMessage: { type: String, default: 'Hello, I would like to inquire about your jewellery.' },
}, { timestamps: true });

export default mongoose.model<IContact>('Contact', ContactSchema);
