import jwt from "jsonwebtoken";
import { SERVER_CONFIG } from "../config/server.config.js";

const JWT_SECRET = SERVER_CONFIG.JWT_SECRET;

export default function verifyToken(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader)
    return res.status(401).json({ error: "Missing Authorization Header" });

  const token = authHeader.split(" ")[1];
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch {
    res.status(403).json({ error: "Invalid or expired token" });
  }
}
