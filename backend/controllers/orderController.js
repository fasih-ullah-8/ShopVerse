import orderModel from "../models/orderModel.js";
import userModel from "../models/userModel.js";
import Stripe from 'stripe'
import razorpay from 'razorpay'
import * as crypto from 'crypto'

// global variables
const currency = 'inr'
const deliveryCharge = 10

// gateway initialize
const stripe = (process.env.STRIPE_SECRET_KEY && process.env.STRIPE_SECRET_KEY.trim() !== '') 
    ? new Stripe(process.env.STRIPE_SECRET_KEY) 
    : null

const razorpayInstance = (process.env.RAZORPAY_KEY_ID && 
                          process.env.RAZORPAY_KEY_ID.trim && 
                          process.env.RAZORPAY_KEY_ID.trim() !== '' && 
                          process.env.RAZORPAY_KEY_SECRET && 
                          process.env.RAZORPAY_KEY_SECRET.trim && 
                          process.env.RAZORPAY_KEY_SECRET.trim() !== '') 
    ? new razorpay({
        key_id : process.env.RAZORPAY_KEY_ID,
        key_secret : process.env.RAZORPAY_KEY_SECRET,
    })
    : null

// Placing orders using COD Method
const placeOrder = async (req,res) => {
    
    try {
        
        const { userId, items, amount, address} = req.body;

        const orderData = {
            userId,
            items,
            address,
            amount,
            paymentMethod:"COD",
            payment:false,
            date: Date.now()
        }

        const newOrder = new orderModel(orderData)
        await newOrder.save()

        await userModel.findByIdAndUpdate(userId,{cartData:{}})

        res.json({success:true,message:"Order Placed"})


    } catch (error) {
        console.log(error)
        res.json({success:false,message:error.message})
    }

}

// All Orders data for Admin Panel
const allOrders = async (req,res) => {

    try {
        
        const orders = await orderModel.find({})
        res.json({success:true,orders})

    } catch (error) {
        console.log(error)
        res.json({success:false,message:error.message})
    }

}

// User Order Data For Forntend
const userOrders = async (req,res) => {
    try {
        
        const { userId } = req.body

        const orders = await orderModel.find({ userId })
        res.json({success:true,orders})

    } catch (error) {
        console.log(error)
        res.json({success:false,message:error.message})
    }
}

// update order status from Admin Panel
const updateStatus = async (req,res) => {
    try {
        
        const { orderId, status } = req.body

        await orderModel.findByIdAndUpdate(orderId, { status })
        res.json({success:true,message:'Status Updated'})

    } catch (error) {
        console.log(error)
        res.json({success:false,message:error.message})
    }
}

// Placing orders using Stripe Payment
const placeOrderStripe = async (req,res) => {
    try {
        
        const { userId, items, amount, address, paymentIntentId } = req.body;

        if (!stripe) {
            return res.json({success:false,message:"Stripe is not configured"})
        }

        const orderData = {
            userId,
            items,
            address,
            amount,
            paymentMethod:"Stripe",
            payment:true,
            paymentIntentId,
            date: Date.now()
        }

        const newOrder = new orderModel(orderData)
        await newOrder.save()

        await userModel.findByIdAndUpdate(userId,{cartData:{}})

        res.json({success:true,message:"Order Placed"})

    } catch (error) {
        console.log(error)
        res.json({success:false,message:error.message})
    }
}

// Placing orders using Razorpay Payment
const placeOrderRazorpay = async (req,res) => {
    try {
        
        const { userId, items, amount, address, razorpayOrderId } = req.body;

        if (!razorpayInstance) {
            return res.json({success:false,message:"Razorpay is not configured"})
        }

        const orderData = {
            userId,
            items,
            address,
            amount,
            paymentMethod:"Razorpay",
            payment:true,
            razorpayOrderId,
            date: Date.now()
        }

        const newOrder = new orderModel(orderData)
        await newOrder.save()

        await userModel.findByIdAndUpdate(userId,{cartData:{}})

        res.json({success:true,message:"Order Placed"})

    } catch (error) {
        console.log(error)
        res.json({success:false,message:error.message})
    }
}

// Verify Stripe Payment
const verifyStripe = async (req,res) => {
    try {
        
        const { paymentIntentId } = req.body;

        if (!stripe) {
            return res.json({success:false,message:"Stripe is not configured"})
        }

        const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId)

        if (paymentIntent.status === 'succeeded') {
            res.json({success:true,message:"Payment verified"})
        } else {
            res.json({success:false,message:"Payment not verified"})
        }

    } catch (error) {
        console.log(error)
        res.json({success:false,message:error.message})
    }
}

// Verify Razorpay Payment
const verifyRazorpay = async (req,res) => {
    try {
        
        const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

        if (!razorpayInstance) {
            return res.json({success:false,message:"Razorpay is not configured"})
        }

        const generated_signature = crypto
            .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
            .update(razorpay_order_id + "|" + razorpay_payment_id)
            .digest('hex')

        if (generated_signature === razorpay_signature) {
            res.json({success:true,message:"Payment verified"})
        } else {
            res.json({success:false,message:"Payment not verified"})
        }

    } catch (error) {
        console.log(error)
        res.json({success:false,message:error.message})
    }
}

export {verifyRazorpay, verifyStripe ,placeOrder, placeOrderStripe, placeOrderRazorpay, allOrders, userOrders, updateStatus}