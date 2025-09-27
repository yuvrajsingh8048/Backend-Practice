import mongoose from "mongoose";

// Mini Models
const orderItemsSchema = new mongoose.Schema({
    productId: {
        type: String,
        required: true
    },
    quantity: {
        type: Number,
        default: 0
    }
})

const orderSchema = new mongoose.Schema({
    orderPrice: {
        type:Number, 
        required: true
    },
    customer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    address: {
        type: String,
        required: true
    },
    orderItems: [orderItemsSchema], // this can also done in array like what we done in todos and subtodos
    status: {
        type: String,
        enum: ["PENDING", "CANCELLED", "DELIVERED"],
        default: "PENDING"
    }
}, {timestamps: true})

export const Order = mongoose.model('Order', orderSchema)