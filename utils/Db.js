import mongoose from "mongoose";

const  connectDb = ()=>{
        mongoose.connect(`${process.env.MONGO_URI}/car-rental`)
        .then(()=>{
            console.log(`MongoDb connected successfully`)
        })
        .catch((error)=>{
            console.log(`MongoDb not connected ${error.message}`);
        })
     }

export default connectDb;