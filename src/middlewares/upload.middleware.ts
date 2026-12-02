
// @ts-ignore - @types/multer must be installed in the project dependencies
import multer from "multer";
import type { Request } from "express";

export const upload = multer({

    storage: multer.memoryStorage(),

    limits: {
        fileSize: 5 * 1024 * 1024,
    },

    fileFilter(req: Request, file: { mimetype: string }, callback: multer.FileFilterCallback) {
        const allowedTypes = ["image/png", "image/jpeg", "image/jpg"];

        if (!allowedTypes.includes(file.mimetype)) {
            return callback(new Error("Somente imagens são permitidas"));
        }

        callback(null, true);
    },
});