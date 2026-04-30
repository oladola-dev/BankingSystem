
import express from "express";
import {nameEnquiry,intraTransfer,interTransfer,checkBalance,transactionHistory} from "../controllers/transferController.js";
import {protect} from "../middleware/authMiddleware.js";
const r=express.Router();
r.post("/name-enquiry",protect,nameEnquiry);
r.post("/intra-transfer",protect,intraTransfer);
r.post("/inter-transfer",protect,interTransfer);
r.get("/balance",protect,checkBalance);
r.get("/transactions",protect,transactionHistory);
export default r;
