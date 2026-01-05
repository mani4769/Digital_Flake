import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import categoryRoutes from './routes/category';
import authRoutes from './routes/auth';
import subcategoryRoutes from './routes/subcategory';
import productRoutes from './routes/product';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));
app.use('/api/category', categoryRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/subcategory', subcategoryRoutes);
app.use('/api/product', productRoutes);

const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || '';

mongoose.connect(MONGODB_URI)
  .then(() => {
    console.log('Connected to MongoDB');
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err.message || err);
  });

app.get('/', (req, res) => {
  res.send('Digitalflake API running');
});
