import mongoose, {Schema} from "mongoose"

const cartSchema = new Schema({
    addedProduct: {
        type: Schema.Types.ObjectId,
        ref: "Product.model"
    },
    productCount: {
        type: String,
        required: true
    }
}, { timestamps: true })

export const Cart = mongoose.model("Cart", cartSchema)