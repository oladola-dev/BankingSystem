
import mongoose from "mongoose";
const schema = new mongoose.Schema({
 userId:{type:mongoose.Schema.Types.ObjectId,ref:"User"},
 accountNumber:{type:String,unique:true},
 balance:{type:Number,default:15000}
},{timestamps:true});
export default mongoose.model("Account",schema);
