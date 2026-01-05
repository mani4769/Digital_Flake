import express from 'express';
import Category from '../models/Category';
import { upload, cloudinary } from '../config/cloudinary';

const router = express.Router();

// Get all categories
router.get('/', async (req, res) => {
  const categories = await Category.find();
  res.json(categories);
});

// Get single category by ID
router.get('/:id', async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);
    if (!category) {
      return res.status(404).json({ message: 'Category not found' });
    }
    res.json(category);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching category' });
  }
});

// Add category
router.post('/', upload.single('image'), async (req, res) => {
  try {
    const { name, status } = req.body;
    const image = req.file ? (req.file as any).path : '';
    const category = new Category({ name, image, status });
    await category.save();
    res.status(201).json(category);
  } catch (err) {
    res.status(500).json({ message: 'Error creating category' });
  }
});

// Edit category
router.put('/:id', upload.single('image'), async (req, res) => {
  try {
    const { name, status } = req.body;
    const update: any = { name, status };
    if (req.file) update.image = (req.file as any).path;
    const category = await Category.findByIdAndUpdate(req.params.id, update, { new: true });
    res.json(category);
  } catch (err) {
    res.status(500).json({ message: 'Error updating category' });
  }
});

// Delete category
router.delete('/:id', async (req, res) => {
  try {
    await Category.findByIdAndDelete(req.params.id);
    res.json({ message: 'Category deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Error deleting category' });
  }
});

export default router;
