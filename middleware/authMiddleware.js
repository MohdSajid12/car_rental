import jwt from 'jsonwebtoken';
import User from '../models/userModel.js'

export const authMiddleware  =  async(req ,res,next) =>{
    try{
        const token = req.cookies.token;
        if(!token){
            return res.status(404).json({success :false , message : "Token not provided"});
        }
        const decoded = jwt.verify(token ,process.env.JWT);
        if(!decoded){
            return res.status(404).json({success :false , message : "Invalid token"});
        }
        const user = await User.findById(decoded.id).select('-password');
        if(!user){
            return res.status(404).json({success :false , message : 'User not found'});
        }
        req.user = user;
        next();
    }
    catch(error){
        console.log(error);
        return res.status(500).json({success : false ,message :error.message})
    }
}