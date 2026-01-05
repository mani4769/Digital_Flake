import mongoose, { Schema, Document } from 'mongoose';

export interface ISubcategory extends Document {
  name: string;
  category: mongoose.Types.ObjectId;
  image: string;
  status: 'Active' | 'Inactive';
}

const SubcategorySchema: Schema = new Schema({
  name: { type: String, required: true },
  category: { type: Schema.Types.ObjectId, ref: 'Category', required: true },
  image: { type: String, required: true },
  status: { type: String, enum: ['Active', 'Inactive'], default: 'Inactive' },
}, { timestamps: true });

export default mongoose.model<ISubcategory>('Subcategory', SubcategorySchema);
