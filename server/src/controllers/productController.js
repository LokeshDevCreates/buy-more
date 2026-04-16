const asyncHandler = require('express-async-handler');
const Product = require('../models/Product');

exports.getProducts = asyncHandler(async (req, res) => {
  const { category, search, sort, minPrice, maxPrice, page = 1, limit = 12, featured, newArrival, trending } = req.query;
  const query = {};
  if (category) query.category = category;
  if (featured === 'true') query.featured = true;
  if (newArrival === 'true') query.newArrival = true;
  if (trending === 'true') query.trending = true;
  if (search) query.$text = { $search: search };
  if (minPrice || maxPrice) {
    query.price = {};
    if (minPrice) query.price.$gte = Number(minPrice);
    if (maxPrice) query.price.$lte = Number(maxPrice);
  }
  const sortMap = { newest: '-createdAt', oldest: 'createdAt', 'price-asc': 'price', 'price-desc': '-price', rating: '-rating' };
  const sortBy = sortMap[sort] || '-createdAt';
  const skip = (Number(page) - 1) * Number(limit);
  const [products, total] = await Promise.all([
    Product.find(query).sort(sortBy).skip(skip).limit(Number(limit)),
    Product.countDocuments(query)
  ]);
  res.json({ products, total, page: Number(page), pages: Math.ceil(total / Number(limit)) });
});

exports.getProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) return res.status(404).json({ message: 'Product not found' });
  res.json(product);
});

exports.createProduct = asyncHandler(async (req, res) => {
  const product = await Product.create(req.body);
  res.status(201).json(product);
});

exports.updateProduct = asyncHandler(async (req, res) => {
  const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!product) return res.status(404).json({ message: 'Product not found' });
  res.json(product);
});

exports.deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findByIdAndDelete(req.params.id);
  if (!product) return res.status(404).json({ message: 'Product not found' });
  res.json({ message: 'Product deleted' });
});

exports.getFeatured = asyncHandler(async (req, res) => {
  const products = await Product.find({ featured: true }).limit(8);
  res.json(products);
});

exports.seedProducts = asyncHandler(async (req, res) => {
  await Product.deleteMany({});
  const products = [
    { name: 'Oversized Noir Tee', description: 'Premium cotton oversized tee in deep noir. Perfect for casual days.', price: 899, originalPrice: 1299, category: 'men', subcategory: 'tshirts', images: ['https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600'], sizes: ['S','M','L','XL','XXL'], colors: [{ name: 'Black', hex: '#000000' }, { name: 'White', hex: '#FFFFFF' }], stock: 100, sku: 'BM-M-001', featured: true, newArrival: true, trending: true, rating: 4.5, numReviews: 23 },
    { name: 'Slim Fit Cargo Pants', description: 'Modern slim fit cargo pants with multiple utility pockets.', price: 1799, originalPrice: 2499, category: 'men', subcategory: 'pants', images: ['https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600'], sizes: ['S','M','L','XL'], colors: [{ name: 'Olive', hex: '#6B7C44' }, { name: 'Black', hex: '#000000' }], stock: 60, sku: 'BM-M-002', featured: true, trending: true, rating: 4.3, numReviews: 18 },
    { name: 'Floral Wrap Dress', description: 'Elegant floral wrap dress for every occasion.', price: 1599, originalPrice: 2199, category: 'women', subcategory: 'dresses', images: ['https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=600'], sizes: ['XS','S','M','L','XL'], colors: [{ name: 'Floral', hex: '#E8A0BF' }], stock: 45, sku: 'BM-W-001', featured: true, newArrival: true, rating: 4.7, numReviews: 31 },
    { name: 'High-Waist Joggers', description: 'Comfortable high-waist joggers perfect for workouts or lounging.', price: 1299, originalPrice: 1799, category: 'women', subcategory: 'bottomwear', images: ['https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=600'], sizes: ['XS','S','M','L'], colors: [{ name: 'Beige', hex: '#D4C5A9' }, { name: 'Black', hex: '#000000' }], stock: 80, sku: 'BM-W-002', trending: true, rating: 4.4, numReviews: 15 },
    { name: 'Graphic Print Hoodie', description: 'Bold graphic print hoodie with fleece lining.', price: 2199, originalPrice: 2999, category: 'men', subcategory: 'hoodies', images: ['https://images.unsplash.com/photo-1556821840-3a63f15232d0?w=600'], sizes: ['S','M','L','XL','XXL'], colors: [{ name: 'Grey', hex: '#808080' }, { name: 'Navy', hex: '#1B2A4A' }], stock: 50, sku: 'BM-M-003', featured: true, rating: 4.6, numReviews: 42 },
    { name: 'Linen Shirt Dress', description: 'Breezy linen shirt dress for hot summer days.', price: 1899, originalPrice: 2599, category: 'women', subcategory: 'dresses', images: ['https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=600'], sizes: ['XS','S','M','L','XL'], colors: [{ name: 'White', hex: '#FFFFFF' }, { name: 'Sky Blue', hex: '#87CEEB' }], stock: 35, sku: 'BM-W-003', newArrival: true, rating: 4.2, numReviews: 11 },
    { name: 'Kids Dino Tee Set', description: 'Adorable dinosaur print t-shirt and shorts set for kids.', price: 699, originalPrice: 999, category: 'kids', subcategory: 'sets', images: ['https://images.unsplash.com/photo-1519278409-1f56fdda7fe5?w=600'], sizes: ['XS','S','M'], colors: [{ name: 'Green', hex: '#4CAF50' }], stock: 70, sku: 'BM-K-001', featured: true, newArrival: true, rating: 4.8, numReviews: 27 },
    { name: 'Leather Crossbody Bag', description: 'Premium faux leather crossbody bag with adjustable strap.', price: 1499, originalPrice: 2199, category: 'accessories', subcategory: 'bags', images: ['https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600'], sizes: ['Free Size'], colors: [{ name: 'Brown', hex: '#795548' }, { name: 'Black', hex: '#000000' }], stock: 25, sku: 'BM-A-001', trending: true, rating: 4.5, numReviews: 19 },
    { name: 'Denim Jacket Classic', description: 'Timeless denim jacket that goes with everything.', price: 2499, originalPrice: 3499, category: 'men', subcategory: 'jackets', images: ['https://images.unsplash.com/photo-1551537482-f2075a1d41f2?w=600'], sizes: ['S','M','L','XL'], colors: [{ name: 'Blue Denim', hex: '#4A7FB5' }], stock: 40, sku: 'BM-M-004', featured: true, rating: 4.6, numReviews: 35 },
    { name: 'Crop Blazer', description: 'Structured crop blazer for a chic and polished look.', price: 2799, originalPrice: 3799, category: 'women', subcategory: 'jackets', images: ['https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?w=600'], sizes: ['XS','S','M','L'], colors: [{ name: 'Camel', hex: '#C19A6B' }, { name: 'Black', hex: '#000000' }], stock: 30, sku: 'BM-W-004', featured: true, trending: true, rating: 4.7, numReviews: 22 },
    { name: 'Ribbed Knit Sweater', description: 'Cozy ribbed knit sweater for cooler days.', price: 1699, originalPrice: 2299, category: 'women', subcategory: 'topwear', images: ['https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600'], sizes: ['XS','S','M','L','XL'], colors: [{ name: 'Cream', hex: '#F5F5DC' }, { name: 'Rust', hex: '#B7410E' }], stock: 55, sku: 'BM-W-005', newArrival: true, rating: 4.4, numReviews: 14 },
    { name: 'Sneaker Socks Pack', description: 'Set of 5 premium cotton sneaker socks with comfort padding.', price: 399, originalPrice: 599, category: 'accessories', subcategory: 'socks', images: ['https://images.unsplash.com/photo-1586350977771-b3b0abd50c82?w=600'], sizes: ['Free Size'], colors: [{ name: 'White', hex: '#FFFFFF' }, { name: 'Black', hex: '#000000' }], stock: 200, sku: 'BM-A-002', trending: true, rating: 4.3, numReviews: 48 },
  ];
  await Product.insertMany(products);
  res.json({ message: `${products.length} products seeded` });
});
