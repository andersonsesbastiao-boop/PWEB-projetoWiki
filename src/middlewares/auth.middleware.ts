import { Request, Response, NextFunction } from "express";

declare global {
    namespace Express {
        interface Request {
            user?: { userId: number; roleId: number | null };
        }
    }
}

const jwt = require("jsonwebtoken") as {
    verify: (token: string, secret: string) => unknown;
};
export function authMiddleware(
    req: Request,
    res: Response,
    next: NextFunction,
) {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
        return res.status(401).json({ error: "Token não enviado" });
    }
    const [, token] = authHeader.split(" ");
    const secret = process.env.JWT_SECRET;
    if (!secret) {
        throw new Error("JWT_SECRET não definida");
    }
    try {
        const decoded = jwt.verify(token!, process.env.JWT_SECRET!) as {
            userId: number;
            roleId: number | null;
        };

        req.user = decoded;
        next();
    } catch {
        return res.status(401).json({ error: "Token inválido" });
    }
}