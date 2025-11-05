const Category = require('../models/Category');

exports.listCategories = async (req, res) => {
  const categories = await Category.find();
  res.render('category/list', { categories });
};

exports.addCategoryForm = (req, res) => {
  res.render('category/add');
};

exports.createCategory = async (req, res) => {
  const { name } = req.body;
  await Category.create({ name });
  res.redirect('/categories');
};
