
import express from "express";
import {onboardUser} from "../controllers/onboardingController.js";
import {protect} from "../middleware/authMiddleware.js";
const r=express.Router();
r.post("/verify",protect,onboardUser);
export default r;
