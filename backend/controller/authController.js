const User =require('../model/user');
const bcrypt=require('bcrypt');
const jwt=require('jsonwebtoken');
const sendEmail=require('../utils/sendEmail');
 const generatetoken=(id)=>{
    return jwt.sign({id},process.env.JWT_SECRET,{expiresIn:'7d'});
 }
const registerUser =async(req,res)=>{
   const{name,email,password}=req.body;
   try{
    const existingUser=await User.findOne({email});
    if(existingUser){
        return res.status(400).json({message:'User already exists'});
    }
    const salt=await bcrypt.genSalt(10);
    const hashedPassword=await bcrypt.hash(password,salt);

    const user = await User.create({name,email,password:hashedPassword});
    let emailSent = false;
    try {
        const otp=Math.floor(100000+Math.random()*900000).toString();
        const msg=`Welcome to Shopora. Your registration OTP is: ${otp}`;
        await sendEmail(email,'Welcome to Shopora - registration OTP',msg);
        emailSent = true;
    } catch (emailError) {
        console.error('Registration email failed:',emailError);
    }

    res.status(201).json({
        _id:user._id,
        name:user.name,
        email:user.email,
        role:user.role,
        token:generatetoken(user._id),
        emailSent,
        message:emailSent
            ? 'Registration successful. Please check your email.'
            : 'Registration successful, but the email could not be sent. Check the backend email configuration.'})
   }catch(error){
    console.error('Registration failed:',error);
    res.status(500).json({message:'server error'});
   }
};

//LOGIN USER
const loginUser=async(req,res)=>{
    const {email,password}=req.body;
    try{
        const user =await User.findOne({email});
        if(user && (await bcrypt.compare(password,user.password))){
            res.json({
                _id:user._id,
                name:user.name,
                email:user.email,
                role:user.role,
                token:generatetoken(user._id)
            });
        }else{
            res.status(400).json({msg:'invalid email or pass'});
        }
    }catch(error){
         res.status(500).json({message:'server error'});
    }
};

const getUsers=async(req,res)=>{
    try{
        const users=await User.find({}).select('.password');
        res.json(users);
    }catch(error){
        res.status(500).json({message:'server error'});
    }
};

module.exports={
    registerUser,
    loginUser,
    getUsers
};