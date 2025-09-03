import User from "../models/userModel.js"

export const changeRoleToOwner = async(req, res)=>{
    try{
        const id = req.user.id;
        if(req.user.role== 'owner'){
            return res.status(409).json({success:false , message : "You already have the role 'User'"});
        }
        const user = await User.findByIdAndUpdate(id , {role : "owner"},{new :true});
        
        return res.status(200).json({success: true , user ,  message : "Role updated successfully"});
    }
   
    catch(error){
        console.log(error);
        return res.status(500).json({success :false , message : error.message})
    }
}