import { Router, Request, Response } from 'express';
import Subcategory from '../models/Subcategory';
import { upload } from '../config/cloudinary';

const router = Router();

// Get all subcategories (with populated category name)
router.get('/', async (req: Request, res: Response) => {
  try {
    const subcategories = await Subcategory.find().populate('category', 'name');
    res.json(subcategories);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Get single subcategory by ID
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const subcategory = await Subcategory.findById(req.params.id).populate('category', 'name');
    if (!subcategory) {
      return res.status(404).json({ error: 'Subcategory not found' });
    }
    res.json(subcategory);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Create subcategory
router.post('/', upload.single('image'), async (req: Request, res: Response) => {
  try {
    const { name, category, status } = req.body;
    const image = req.file ? (req.file as any).path : '';
    const subcategory = new Subcategory({ name, category, image, status: status || 'Inactive' });
    await subcategory.save();
    res.status(201).json(subcategory);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Update subcategory
router.put('/:id', upload.single('image'), async (req: Request, res: Response) => {
  try {
    const { name, category, status } = req.body;
    const updateData: any = { name, category, status };
    if (req.file) {
      updateData.image = (req.file as any).path;
    }
    const subcategory = await Subcategory.findByIdAndUpdate(req.params.id, updateData, { new: true });
    res.json(subcategory);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Delete subcategory
router.delete('/:id', async (req: Request, res: Response) => {
  try {
    await Subcategory.findByIdAndDelete(req.params.id);
    res.json({ message: 'Subcategory deleted' });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

export default router;
