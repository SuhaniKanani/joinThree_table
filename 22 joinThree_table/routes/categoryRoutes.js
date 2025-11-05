const express = require('express');
const router = express.Router();
const controller = require('../controllers/categoryController');

router.get('/', controller.listCategories);
router.get('/add', controller.addCategoryForm);
router.post('/add', controller.createCategory);

module.exports = router;
