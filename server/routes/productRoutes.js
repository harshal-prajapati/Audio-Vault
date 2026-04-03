import express from 'express';
import { 
  getProducts, 
  createProduct, 
  updateProduct, 
  deleteProduct,
  getProductById
} from '../controllers/productController.js';

import { upload } from '../middlewares/uploadMiddleware.js';

const router = express.Router();

// Base path is usually /api/products
router.get('/', getProducts);
// router.post('/', createProduct);

// Use upload.single('image') to process the file before the controller
router.post('/', upload.single('image'), createProduct);
router.put('/:id', upload.single('image'), updateProduct);

// This matches the frontend axios.get(`.../api/products/${id}`)
router.get('/:id', getProductById);

// // ID-specific routes
// router.put('/:id', updateProduct);
router.delete('/:id', deleteProduct);

export default router;












// import express from 'express'
// const router = express.Router();
// import { getProducts, createProduct } from '../controllers/productController.js'

// router.get('/', getProducts);
// router.post('/', createProduct); // Usually protected by Admin middleware

// export default router;