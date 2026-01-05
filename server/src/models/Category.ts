import mongoose, { Document, Schema } from 'mongoose';

export interface ICategory extends Document {
  name: string;
  image: string;
  status: 'Active' | 'Inactive';
}

const CategorySchema: Schema = new Schema({
  name: { type: String, required: true },
  image: { type: String, required: true },
  status: { type: String, enum: ['Active', 'Inactive'], default: 'Inactive' },
});

export default mongoose.model<ICategory>('Category', CategorySchema);
