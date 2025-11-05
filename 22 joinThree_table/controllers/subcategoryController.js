const Subcategory = require('../models/Subcategory');
const Category = require('../models/Category');

exports.listSubcategories = async (req, res) => {
  const subcategories = await Subcategory.find().populate('categoryId');
  res.render('subcategory/list', { subcategories });
};

exports.addSubcategoryForm = async (req, res) => {
  const categories = await Category.find();
  res.render('subcategory/add', { categories });
};

exports.createSubcategory = async (req, res) => {
  const { name, categoryId } = req.body;
  await Subcategory.create({ name, categoryId });
  res.redirect('/subcategories');
};
