import express from 'express';
import { 
  createOrder, 
  getOrders, 
  updateOrderStatus 
} from '../controllers/orderController.js';

const router = express.Router();

// Public/User: Place an order
router.post('/', createOrder);

// Admin: View and Manage orders
router.get('/', getOrders);
router.put('/:id', updateOrderStatus);

export default router;