
import mongoose from "mongoose";
const schema = new mongoose.Schema({
 senderAccount:String,
 receiverAccount:String,
 amount:Number,
 type:String,
 status:String,
 reference:String
},{timestamps:true});
export default mongoose.model("Transaction",schema);
