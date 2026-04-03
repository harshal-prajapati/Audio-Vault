import dotenv from 'dotenv';
dotenv.config();
import express from 'express';
import cors from 'cors';
import fs from 'fs'; // Added for folder management
import path from 'path';
import connectDB from './db/db.js';

// Route Imports
import authRoutes from './routes/authRoutes.js';
import productRoutes from './routes/productRoutes.js';
import categoryRoutes from './routes/categoryRoutes.js';
import orderRoutes from './routes/orderRoutes.js'; // New Import

const __dirname = path.resolve();
const app = express();

// 1. DATABASE CONNECTION
connectDB();

// 2. MIDDLEWARE
app.use(express.json());
app.use(cors());
app.use(express.urlencoded({ extended: true }));

// 3. UPLOADS DIRECTORY SAFETY CHECK
// This prevents Multer from crashing if the 'uploads' folder is missing
const uploadDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir);
    console.log("DEBUG: Created missing 'uploads' directory");
}

// 4. STATIC FILES
// Serves images so they are accessible via http://localhost:5555/uploads/filename.jpg
app.use('/uploads', express.static(uploadDir));

// 5. API ROUTES
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/orders', orderRoutes); // Registered Order Routes

// 6. SERVER INITIALIZATION
const PORT = process.env.PORT || 5555; // Matches your frontend URL
app.listen(PORT, () => {
    console.log(`🚀 Vault Server running on port: ${PORT}`);
});



















// // // require('dotenv').config()
// // import dotenv from "dotenv"
// // dotenv.config()

// // console.log("DEBUG: MONGODB_URI is", process.env.MONGODB_URI);
// // import connectDB from './db/db.js'
// // import {app} from './app.js'

// // connectDB()
// //     .then(() => {
// //         app.listen(process.env.PORT || 5000, () => {
// //             console.log(`Server is running pn port: ${process.env.PORT}`)
// //         })
// //     })
// //     .catch((err) => { console.log("MongoDB connection failed", err) })



// import dotenv from 'dotenv'
// dotenv.config()
// import express from 'express'
// import cors from 'cors'
// import connectDB from './db/db.js'
// import authRoutes from './routes/authRoutes.js'
// import productRoutes from './routes/productRoutes.js'
// import categoryRoutes from './routes/categoryRoutes.js';

// import path from 'path';
// const __dirname = path.resolve();

// connectDB();

// const app = express()
// app.use(express.json())
// app.use(cors())

// app.use(express.urlencoded({ extended: true }));
// // This allows the browser to access http://localhost:5555/uploads/filename.jpg
// app.use('/uploads', express.static(path.join(__dirname, '/uploads')));

// // console.log("FILES:", req.file); // Should show image details
// // console.log("BODY:", req.body);  // Should show your text fields

// app.use('/api/auth', authRoutes)
// app.use('/api/products', productRoutes);
// app.use('/api/categories', categoryRoutes);

// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => console.log(`Server running on port: ${PORT}`))