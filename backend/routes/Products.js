const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

// Test route to check router
router.get('/test', (req, res) => {
  res.json({ message: "Products route is working ✅" });
});

// GET all products
router.get('/', async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST add product
router.post('/', async (req, res) => {
  const product = new Product(req.body);
  try {
    const savedProduct = await product.save();
    res.status(201).json(savedProduct);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PUT update product by ID
router.put('/:id', async (req, res) => {
  try {
    const updated = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: 'Cannot update product' });
  }
});

// DELETE product by ID
router.delete('/:id', async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted product' });
  } catch (err) {
    res.status(400).json({ message: 'Cannot delete product' });
  }
});

module.exports = router;
