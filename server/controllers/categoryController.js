import Category from '../models/Category.js';
import Product from '../models/Product.js';

// @desc    Get all categories with product counts
export const getCategories = async (req, res) => {
  try {
    const categories = await Category.find();
    
    // For each category, count the products that reference its ID
    const categoriesWithCount = await Promise.all(
      categories.map(async (cat) => {
        const count = await Product.countDocuments({ category: cat._id });
        return {
          ...cat._doc,
          productCount: count, // This adds the count dynamically to the response
        };
      })
    );

    res.status(200).json(categoriesWithCount);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a category
export const createCategory = async (req, res) => {
  try {
    const { name, slug, description } = req.body;
    const newCategory = await Category.create({ name, slug, description });
    res.status(201).json(newCategory);
  } catch (error) {
    res.status(400).json({ message: "Category creation failed. Name might already exist." });
  }
};

// @desc    Update a category
export const updateCategory = async (req, res) => {
  try {
    const updatedCategory = await Category.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!updatedCategory) return res.status(404).json({ message: "Category not found" });
    res.status(200).json(updatedCategory);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Delete a category
export const deleteCategory = async (req, res) => {
  try {
    // Check if products are currently using this category
    const linkedProducts = await Product.findOne({ category: req.params.id });
    if (linkedProducts) {
      return res.status(400).json({ 
        message: "Cannot delete category: It still has products assigned to it." 
      });
    }

    await Category.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Category removed successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};