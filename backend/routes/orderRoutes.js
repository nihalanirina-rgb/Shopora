const express=require('express');
const {protect}=require('../middleware/authmiddleware');
const {admin}=require('../middleware/adminmiddleware');
const {createOrder,getOrder,myorders,updateOrderstatus}=require('../controller/orderController');

const router =express.Router();
router.route('/').post(protect,createOrder).get(protect,admin,getOrder);
router.route('/myorders').get(protect,myorders);
router.route('/:id/status').put(protect,admin,updateOrderstatus);

module.exports=router;