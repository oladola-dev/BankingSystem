
import mongoose from "mongoose";
const schema = new mongoose.Schema({
 fullName:String,
 email:{type:String,unique:true},
 password:String,
 bvn:String,
 nin:String,
 isVerified:{type:Boolean,default:false}
},{timestamps:true});
export default mongoose.model("User",schema);
