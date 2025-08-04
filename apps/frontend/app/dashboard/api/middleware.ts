// import type { NextFunction, Request, Response } from "express";
// import jwt from "jsonwebtoken";
// import { JWT_PUBLIC_KEY } from "./config";

// export function authMiddleware(req: Request, res: Response, next: NextFunction) {
//     const token = req.headers['authorization'];
//     if (!token) {
//         return res.status(401).json({ error: 'Unauthorized' });
//     }

//     const decoded = jwt.verify(token, JWT_PUBLIC_KEY);
//     console.log(decoded);
//     if (!decoded || !decoded.sub) {
//         return res.status(401).json({ error: 'Unauthorized' });
//     }

//     req.userId = decoded.sub as string;
    
//     next()
// }

import type { Request, Response, NextFunction, RequestHandler } from "express";
import jwt from "jsonwebtoken";
import { JWT_PUBLIC_KEY } from "./config";

export const authMiddleware: RequestHandler = (req, res, next) => {
  const token = req.headers["authorization"];
  console.log("Authorization header:", token);
  if (!token) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }

  try {
    const decoded = jwt.verify(token, JWT_PUBLIC_KEY);
    console.log("Decoded JWT:", decoded);
    if (!decoded || !decoded.sub) {
      res.status(401).json({ error: "Unauthorized" });
      return;
    }

    req.userId = decoded.sub as string;
    next();
  } catch (err) {
    console.error("JWT verification error:", err);
    res.status(401).json({ error: "Invalid clerk token" });
  }
};



