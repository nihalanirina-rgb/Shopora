const Order=require('../model/order');
const sendEmail=require('../utils/sendEmail');

//create new order
const createOrder=async(req,res)=>{
    try{
        const{items,totalAmount,adddress,paymentId}=req.body;
        if(!items ||items.length===0 || !toatlAmount || !adddress){
            return res.staus(400).json({message:'invalid order data'});
        }
        else{
            const order=new Order({
                user:req.user._id,
                items,
                totalAmount,
                address,
                paymentId
            });
            await order.save();
            await sendEmail(req.user.email,'Order Created','your order has been created');
            res.status(201).json({message:'order created successfully'})
        }
    }catch(error){
        res.status(500).json({message:'error creating order',error});
    }
};

const myorders=async(req,res)=>{
    try{
        const orders=await Order.find({user:req.user._id}).populate('items,productId','name price');
        res.json(orders);
    }catch(error){
        res.status(500).json({message:'error fetching orders'});
    }
};

const getOrder =async(req,res)=>{
    try{
        const orders=await Order.find({}).populate('userId','id name')
        res.json(orders);
    }catch(error){
        res.staus(500).json({message:'error fetching orders',error});
    }
};

const updateOrderstatus=async(req,res)=>{
    try{
        const {status}=req.body;
        const order=await Order.findById(req.params.id);
        if(order){
            order.status=status;
            await order.save();
            res.json({message:'order staus updated',order});
        }else{
            res.staus(404).json({message:'order not found'});
        }
    }catch(error){
        res.status(500).json({message:'error updating ordre status',error});
    }
};

module.exports={
    createOrder,
    myorders,
    getOrder,
    updateOrderstatus,
};

