const express=require("express");

const{protect}=require('../middleware/authmiddleware');
const{admin}=require('../middleware/adminmiddleware');
const{getProducts,getProductbyid,createProduct,updateProduct,deleteProduct}=require('../controller/productController');
const multer=require('multer');
const upload = multer({dest:'uploads/'});
const router=express.Router();

router.route('/').get(getProducts).post(protect,admin,upload.single('image'),createProduct);
router.route('/:id').get(getProductbyid).put(protect,admin,upload.single('image'),updateProduct).delete(protect,admin,deleteProduct);

module.exports=router;