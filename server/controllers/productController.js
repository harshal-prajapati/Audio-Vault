import Product from '../models/Product.js';

// @desc    Create new product with image upload
// @route   POST /api/products
export const createProduct = async (req, res) => {
  try {
    // If you see "Request body is missing", Multer is not working correctly
    if (!req.body || Object.keys(req.body).length === 0) {
      return res.status(400).json({ message: "Request body is missing" });
    }

    const { name, category, price, stock, description } = req.body;
    
    // Check for the file provided by Multer
    const imagePath = req.file ? `/uploads/${req.file.filename}` : ""; 

    const product = await Product.create({
      name,
      category,
      price: Number(price),
      stock: Number(stock),
      image: imagePath,
      description,
    });

    res.status(201).json(product);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Get all products (populated with category data)
// @route   GET /api/products
export const getProducts = async (req, res) => {
  try {
    const products = await Product.find().populate('category');
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update existing product with optional image replacement
// @route   PUT /api/products/:id
export const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    
    // Prepare update data from body
    let updateData = { ...req.body };

    // If a new file is uploaded, update the image path
    if (req.file) {
      updateData.image = `/uploads/${req.file.filename}`;
    }

    if (req.body.price) updateData.price = Number(req.body.price);
    if (req.body.stock) updateData.stock = Number(req.body.stock);

    const product = await Product.findByIdAndUpdate(
      id,
      updateData,
      { new: true, runValidators: true }
    ).populate('category');

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.json(product);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Delete product
// @route   DELETE /api/products/:id
export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.findByIdAndDelete(id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    
    // Note: In a production app, you should also delete the physical file 
    // from the /uploads folder here using the 'fs' module.

    res.json({ message: "Product deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single product by ID
// @route   GET /api/products/:id
export const getProductById = async (req, res) => {
  try {
    const { id } = req.params;

    // Find product and include category details
    const product = await Product.findById(id).populate('category');

    if (!product) {
      return res.status(404).json({ message: "Instrument not found in the vault" });
    }

    res.json(product);
  } catch (error) {
    // Handle invalid MongoDB ObjectIDs
    res.status(400).json({ message: "Invalid Product ID" });
  }
};


















// import Product from '../models/Product.js';

// // @desc    Create new product with all fields
// // @route   POST /api/products
// export const createProduct = async (req, res) => {
//   try {
//     const { name, category, price, stock, image, description } = req.body;

//     const product = await Product.create({
//       name,
//       category,
//       price,
//       stock,
//       image,
//       description,
//     });

//     res.status(201).json(product);
//   } catch (error) {
//     res.status(400).json({ message: error.message });
//   }
// };

// // @desc    Get all products (populated with category data)
// // @route   GET /api/products
// export const getProducts = async (req, res) => {
//   try {
//     const products = await Product.find().populate('category');
//     res.json(products);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

// // @desc    Update existing product
// // @route   PUT /api/products/:id
// export const updateProduct = async (req, res) => {
//   try {
//     const { id } = req.params;

//     // findByIdAndUpdate with runValidators ensures the new data matches the schema
//     const product = await Product.findByIdAndUpdate(
//       id,
//       req.body,
//       { new: true, runValidators: true }
//     ).populate('category');

//     if (!product) {
//       return res.status(404).json({ message: "Product not found" });
//     }
//     res.json(product);
//   } catch (error) {
//     res.status(400).json({ message: error.message });
//   }
// };

// // @desc    Delete product
// // @route   DELETE /api/products/:id
// export const deleteProduct = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const product = await Product.findByIdAndDelete(id);

//     if (!product) {
//       return res.status(404).json({ message: "Product not found" });
//     }
//     res.json({ message: "Product deleted successfully" });
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };






























// // import Product from '../models/Product.js';

// // // Create new product
// // const createProduct = async (req, res) => {
// //   try {
// //     const product = await Product.create(req.body);
// //     res.status(201).json(product);
// //   } catch (error) {
// //     res.status(400).json({ message: error.message });
// //   }
// // };

// // // Get all products
// // const getProducts = async (req, res) => {
// //   try {
// //     const products = await Product.find().populate('category');
// //     res.json(products);
// //   } catch (error) {
// //     res.status(500).json({ message: error.message });
// //   }
// // };

// // // Update product
// // const updateProduct = async (req, res) => {
// //   try {
// //     const { id } = req.params;
// //     const product = await Product.findByIdAndUpdate(id, req.body, {
// //       new: true, // Return the updated document
// //       runValidators: true, // Ensure the update follows your schema rules
// //     });

// //     if (!product) {
// //       return res.status(404).json({ message: "Product not found" });
// //     }
// //     res.json(product);
// //   } catch (error) {
// //     res.status(400).json({ message: error.message });
// //   }
// // };

// // // Delete product
// // const deleteProduct = async (req, res) => {
// //   try {
// //     const { id } = req.params;
// //     const product = await Product.findByIdAndDelete(id);

// //     if (!product) {
// //       return res.status(404).json({ message: "Product not found" });
// //     }
// //     res.json({ message: "Product deleted successfully" });
// //   } catch (error) {
// //     res.status(500).json({ message: error.message });
// //   }
// // };

// // export { createProduct, getProducts, updateProduct, deleteProduct };