import User from "../models/User.js";
import { verifyBVN, verifyNIN } from "../services/nibssService.js";

export const onboardUser = async (req, res) => {
  console.log("req.user =>", req.user);
  console.log("Authorization =>", req.headers.authorization);

  const { bvn, nin } = req.body;

  const user = await User.findById(req.user.id);
  if (!user) return res.status(404).json({ msg: "User not found" });

  let result;
  if (bvn) { result = await verifyBVN(bvn); user.bvn = bvn; }
  else if (nin) { result = await verifyNIN(nin); user.nin = nin; }
  else return res.status(400).json({ msg: "Provide BVN or NIN" });

  if (result.status !== "success") return res.status(400).json({ msg: "Verification failed" });

  user.isVerified = true;
  await user.save();
  res.json({ msg: "Verified" });
};