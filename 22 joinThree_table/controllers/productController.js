const Product = require('../models/Product');
const Category = require('../models/Category');
const Subcategory = require('../models/Subcategory');

exports.listProducts = async (req, res) => {
  const products = await Product.find().populate('categoryId').populate('subcategoryId');
  res.render('product/list', { products });
};

exports.addProductForm = async (req, res) => {
  const categories = await Category.find();
  const subcategories = await Subcategory.find().populate('categoryId');
  res.render('product/add', { categories, subcategories });
};

exports.createProduct = async (req, res) => {
  const { name, price, categoryId, subcategoryId } = req.body;
  await Product.create({ name, price, categoryId, subcategoryId });
  res.redirect('/products');
};
