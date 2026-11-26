const Order = require("../model/order");
const Product = require("../model/Product");
const User = require("../model/user");
const getAdminstats=async(req,res)=>{
    try{
        const totalusers=await User.countDocuments({role:'user'});
        const totalorders=await Order.countDocuments({});
        const totalproducts=await Product.countDocuments({});
        const orders=await Order.find({});
        const totalincome=orders.reduce((acc, order) => acc + order.totalAmount, 0);
        res.json({
            totalusers,
            totalorders,
            totalproducts,
            totalincome:totalincome,
        });
    }
    catch(error){
        res.status(500).json({message:"server error"});

    }
};     

module.exports = { getAdminstats };
