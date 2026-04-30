
import Account from "../models/Account.js";
import User from "../models/User.js";
import {generateAccountNumber} from "../utils/generateAccountNumber.js";

export const createAccount=async(req,res)=>{
 const user=await User.findById(req.user.id);
 if(!user.isVerified) return res.status(400).json({msg:"Not verified"});
 const exists=await Account.findOne({userId:user._id});
 if(exists) return res.status(400).json({msg:"Already has account"});
 const acc=await Account.create({
  userId:user._id,
  accountNumber:generateAccountNumber(),
  balance:15000
 });
 res.json(acc);
};
