const express = require('express');
const router = express.Router();
const controller = require('../controllers/subcategoryController');

router.get('/', controller.listSubcategories);
router.get('/add', controller.addSubcategoryForm);
router.post('/add', controller.createSubcategory);

module.exports = router;
