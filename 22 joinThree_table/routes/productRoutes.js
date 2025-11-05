const express = require('express');
const router = express.Router();
const controller = require('../controllers/productController');

router.get('/', controller.listProducts);
router.get('/add', controller.addProductForm);
router.post('/add', controller.createProduct);

module.exports = router;
