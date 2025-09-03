import express from 'express';
import dotenv from 'dotenv';
import connectDb from './utils/Db.js';
import userRoutes from './routes/userRoutes.js'
import cookieParser from 'cookie-parser';

dotenv.config();
const app = express();
const PORT = process.env.PORT  || 5000;

app.use(express.json());
app.use(cookieParser());


app.get('/' ,(req,res)=>{
    res.send("Api is working")
})

app.use('/auth' , userRoutes);


app.listen(PORT ,()=>{
    console.log(`server is listen at the ${PORT}`);
    connectDb(); 
})