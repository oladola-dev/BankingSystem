
import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const register=async(req,res)=>{
 const {fullName,email,password}=req.body;
 const hash=await bcrypt.hash(password,10);
 const user=await User.create({fullName,email,password:hash});
 res.json(user);
};

export const login=async(req,res)=>{
 const {email,password}=req.body;
 const user=await User.findOne({email});
 if(!user) return res.status(400).json({msg:"User not found"});
 const ok=await bcrypt.compare(password,user.password);
 if(!ok) return res.status(400).json({msg:"Invalid"});
 const token=jwt.sign({id:user._id},process.env.JWT_SECRET);
 res.json({token});
};
