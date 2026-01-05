import mongoose, { Schema, Document } from 'mongoose';

export interface IProduct extends Document {
  name: string;
  category: mongoose.Types.ObjectId;
  subcategory: mongoose.Types.ObjectId;
  image: string;
  status: 'Active' | 'Inactive';
}

const ProductSchema: Schema = new Schema({
  name: { type: String, required: true },
  category: { type: Schema.Types.ObjectId, ref: 'Category', required: true },
  subcategory: { type: Schema.Types.ObjectId, ref: 'Subcategory', required: true },
  image: { type: String, required: true },
  status: { type: String, enum: ['Active', 'Inactive'], default: 'Inactive' },
}, { timestamps: true });

export default mongoose.model<IProduct>('Product', ProductSchema);
