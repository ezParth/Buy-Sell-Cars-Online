import { secretKey } from "../controller/User.controller.ts"
import jwt from "jsonwebtoken"

export const isAuthenticated = (req: any, res: any, next: any) => {
    try {
      const authHeader = req.headers["authorization"];
      if (!authHeader) {
        return res.status(401).json({ message: "No token provided", success: false });
      }
  
      const token = authHeader.split(" ")[1];
      if (!token) {
        return res.status(401).json({ message: "Invalid token format", success: false });
      }
  
      jwt.verify(token, secretKey, (err: any, decoded: any) => {
        if (err) {
          return res.status(401).json({ message: "Invalid token", success: false });
        }
  
        // Attach decoded user to req
        req.user = {
          username: decoded.username,
        };
  
        next();
      });
    } catch (error) {
      console.error("ERROR (isAuthenticated):", error);
      return res.status(500).json({
        error,
        success: false,
        message: "Internal server error",
      });
    }
  };