const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

// Add product (Farmer)
router.post('/', async (req, res) => {
  try {
    const { name, price, quantity, farmerId } = req.body;

    const product = new Product({
      name,
      price,
      quantity,
      farmerId,
    });

    await product.save();
    res.status(201).json({ message: 'Product added successfully', product });

  } catch (err) {
    res.status(500).json({ message: 'Failed to add product' });
  }
});

// Get all products (Buyer)
router.get('/', async (req, res) => {
  const products = await Product.find();
  res.json(products);
});

module.exports = router;
