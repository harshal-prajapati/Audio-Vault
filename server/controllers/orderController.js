import Order from '../models/Order.js';
import Product from '../models/Product.js';

// @desc    Create new order & Decrease Product Stock
// @route   POST /api/orders
export const createOrder = async (req, res) => {
  try {
    const { user, orderItems, shippingAddress, totalPrice } = req.body;

    if (!orderItems || orderItems.length === 0) {
      return res.status(400).json({ message: "No items in order" });
    }

    const order = await Order.create({
      user,
      orderItems,
      shippingAddress,
      totalPrice
    });

    // Reduce stock for each item ordered
    for (const item of orderItems) {
      await Product.findByIdAndUpdate(item.product, {
        $inc: { stock: -item.quantity } 
      });
    }

    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all orders with populated data
// @route   GET /api/orders
export const getOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate('user', 'fullname email') // Get customer info
      .populate('orderItems.product') // Get product details (images, etc)
      .sort({ createdAt: -1 });

    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update order status
// @route   PUT /api/orders/:id
export const updateOrderStatus = async (req, res) => {
  try {
    const order = await Order.findByIdAndUpdate(
      req.params.id, 
      { status: req.body.status }, 
      { new: true }
    );

    if (!order) return res.status(404).json({ message: "Order not found" });
    res.json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};