
import Account from "../models/Account.js";
import Transaction from "../models/Transaction.js";
import {v4 as uuidv4} from "uuid";
import {interBankTransfer} from "../services/nibssService.js";

export const nameEnquiry=async(req,res)=>{
 const acc=await Account.findOne({accountNumber:req.body.accountNumber}).populate("userId");
 if(!acc) return res.status(404).json({msg:"Not found"});
 res.json({name:acc.userId.fullName});
};

export const intraTransfer=async(req,res)=>{
 const {receiverAccountNumber,amount}=req.body;
 const sender=await Account.findOne({userId:req.user.id});
 const receiver=await Account.findOne({accountNumber:receiverAccountNumber});
 if(!receiver) return res.status(404).json({msg:"Receiver not found"});
 if(sender.balance<amount) return res.status(400).json({msg:"Insufficient"});
 const tx=await Transaction.create({
  senderAccount:sender.accountNumber,
  receiverAccount:receiver.accountNumber,
  amount,type:"INTRA",status:"PENDING",reference:uuidv4()
 });
 sender.balance-=amount; receiver.balance+=amount;
 await sender.save(); await receiver.save();
 tx.status="SUCCESS"; await tx.save();
 res.json(tx);
};

export const interTransfer=async(req,res)=>{
 const {receiverAccountNumber,amount}=req.body;
 const sender=await Account.findOne({userId:req.user.id});
 if(sender.balance<amount) return res.status(400).json({msg:"Insufficient"});
 const tx=await Transaction.create({
  senderAccount:sender.accountNumber,
  receiverAccount:receiverAccountNumber,
  amount,type:"INTER",status:"PENDING",reference:uuidv4()
 });
 await interBankTransfer();
 sender.balance-=amount; await sender.save();
 tx.status="SUCCESS"; await tx.save();
 res.json(tx);
};

export const checkBalance=async(req,res)=>{
 const acc=await Account.findOne({userId:req.user.id});
 res.json({balance:acc.balance});
};

export const transactionHistory=async(req,res)=>{
 const acc=await Account.findOne({userId:req.user.id});
 const txs=await Transaction.find({
  $or:[{senderAccount:acc.accountNumber},{receiverAccount:acc.accountNumber}]
 });
 res.json(txs);
};
