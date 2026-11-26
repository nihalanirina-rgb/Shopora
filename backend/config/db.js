const mongoose =require('mongoose');
const connectDB=async()=>{
    try{
        const conn = await mongoose.connect(process.env.MONGO_URI)//jb tk connect nhi hoga code aage nhi bdhega
        console.log('MongoDB connected succesfully');
    }
    catch(error){
        console.log('MongoDB connection failed:',error.message);
        process.exit(1);
    }
};
module.exports=connectDB;