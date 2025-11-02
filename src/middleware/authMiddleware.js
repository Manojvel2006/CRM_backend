import jwt from "jsonwebtoken";
import Admin from "../models/adminModel.js";

export const protect = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    // 🧾 Log what was received (for debugging)
    console.log("Authorization header:", authHeader);

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "No or invalid token header" });
    }

    const token = authHeader.split(" ")[1];
    console.log("Extracted Token:", token);

    // 🔐 Verify the token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log("Decoded Token:", decoded);

    // 🧍‍♂️ Attach admin to request
    req.user = await Admin.findById(decoded.id).select("-password");
    if (!req.user) {
      return res.status(401).json({ message: "Admin not found for token" });
    }

    next();
  } catch (error) {
    console.error("Auth Error:", error.message);
    return res.status(401).json({ message: "Invalid token", error: error.message });
  }
};
