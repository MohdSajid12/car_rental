import User from '../models/userModel.js';
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const register = async(req , res)=>{
     try{
         const {name , email , password} = req.body || {}
         if(!name || !email || !password ){
             return res.status(404).json({success : false , message : "All fields required"})
         }
         const userExists = await User.findOne({email});
         if(userExists){
             return res.status(401).json({success : false , message : "Email already registered"})
         }
         const hashedPassword = await bcrypt.hash(password,10);
         const user = new User({
               name , email , password : hashedPassword
         })
         await user.save();
         return res.status(200).json({success : true , message : "User registered successfully"})
     }
     catch(error){
        console.log(error);
        res.status(500).json({success : false , message : "Something went wrong"})
     }
}

export const login = async(req , res)=>{
    try{
        const {email , password} =  req.body || {};
        if(!email || !password){
            return res.status(400).json({success:false , message : "All fields required"});
        }
        const user = await User.findOne({email});
        if(!user){
            res.status(401).json({success:false , message : "user not registered"});
        }
        const isPasswordMatch = await bcrypt.compare(password , user.password);
        if(!isPasswordMatch){
            return res.status(404).json({success : false , message : "Invalid credentials"});
        }        
        const token = jwt.sign({id :user._id} ,process.env.JWT , {expiresIn : '1d'})
        
        // httpOnly → JS se access block karta hai (XSS se bachav).
        // secure → Cookie sirf HTTPS par send hoti hai.
        // sameSite: 'strict' → Cross-site requests me cookie nahi bhejta (CSRF se bachav).
        // maxAge → Cookie ki expiry time set karta hai.
        res.cookie(token ,'token',{
            httpOnly :true,
            secure :true,
            sameSite : 'strict',
            maxAge : 3 *24 *60 *60 *1000
        })
        return res.status(200).json({success : true , message : 'Login Successfully'})
        
    }
    catch(error){
        console.log(error);
        res.status(500).json({success : true , message : "Something went wrong"})
    }
}