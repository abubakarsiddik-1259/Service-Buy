import { NextFunction, Request, Response } from "express";

import config from "../config";
import { JwtPayload } from "jsonwebtoken";

import httpsStatus from "http-status";
import { UserRole } from "../../prisma/generated/prisma/enums";
import { catchAsync } from "../ulils/catchAsync";
import { jwtUtils } from "../ulils/jwt";
import { prisma } from "../lib";


declare global {
  namespace Express {
    interface Request {
      user?: {
        email: string;
        name: string;
        id: string;
        role: UserRole;
      } | JwtPayload;
    }
  }
}

export const auth = (...requiredRoles: UserRole[]) => {
  return catchAsync(async (req: Request, res: Response, next: NextFunction) => {
 
      const token = req.cookies.accessToken ?
            req.cookies.accessToken 
            :
            req.headers.authorization?.startsWith("Bearer ") ? 
            req.headers.authorization?.split(" ")[1] 
            : req.headers.authorization;

   
    if (!token) {
      throw new Error(
        "token not found",
      );
    }

    const verifiedToken = jwtUtils.verifyToken(token, config.jwt_access_secret);

    if (!verifiedToken.success) {
      throw new Error(verifiedToken.error);
    }

    const { email, name, id, role } = verifiedToken.data as JwtPayload;

    if (requiredRoles.length && !requiredRoles.includes(role)) {
      return res.status(403).json({
        success: false,
        statusCode: httpsStatus.FORBIDDEN,
        message: "Forbidden no permition",
      });
    }

    const user = await prisma.user.findUnique({
      where: {
        id,
        email,
        name,
        role,
      },
    });

    if (!user) {
      throw new Error("User not found. please log in again.");
    }

    if (user.status === "BLOCKED") {
      throw new Error("you accound has blocked. plese connect support");
    }

    req.user = {
      email,
      name,
      id,
      role,
    };

    next();
  });
};
