import { Router, Request, Response } from 'express';
import Product from '../models/Product';
import { upload } from '../config/cloudinary';

const router = Router();

// Get all products (with category and subcategory populated)
router.get('/', async (req: Request, res: Response) => {
  try {
    const products = await Product.find()
      .populate('category', 'name')
      .populate('subcategory', 'name');
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Get single product by ID
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const product = await Product.findById(req.params.id)
      .populate('category', 'name')
      .populate('subcategory', 'name');
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.json(product);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Create product
router.post('/', upload.single('image'), async (req: Request, res: Response) => {
  try {
    const { name, category, subcategory, status } = req.body;
    const image = req.file ? (req.file as any).path : '';
    const product = new Product({ name, category, subcategory, image, status: status || 'Inactive' });
    await product.save();
    res.status(201).json(product);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Update product
router.put('/:id', upload.single('image'), async (req: Request, res: Response) => {
  try {
    const { name, category, subcategory, status } = req.body;
    const updateData: any = { name, category, subcategory, status };
    if (req.file) {
      updateData.image = (req.file as any).path;
    }
    const product = await Product.findByIdAndUpdate(req.params.id, updateData, { new: true });
    res.json(product);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Delete product
router.delete('/:id', async (req: Request, res: Response) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: 'Product deleted' });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

export default router;
