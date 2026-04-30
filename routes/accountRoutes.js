
import express from "express";
import {createAccount} from "../controllers/accountController.js";
import {protect} from "../middleware/authMiddleware.js";
const r=express.Router();
r.post("/create",protect,createAccount);
export default r;
