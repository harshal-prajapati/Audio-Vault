import mongoose from 'mongoose';

const categorySchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  slug: { type: String, required: true, unique: true },
  // Change SVGStringList to String
  status: { 
    type: String, 
    enum: ["active", "inactive"], // Corrected "actve" typo as well
    default: "active" 
  },
}, { timestamps: true });

const Category = mongoose.model('Category', categorySchema);

export default Category;