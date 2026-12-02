"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UploadArticleImageService = void 0;
const crypto_1 = __importDefault(require("crypto"));
const path_1 = __importDefault(require("path"));
const promises_1 = __importDefault(require("fs/promises"));
const prisma_1 = require("../lib/prisma");
class UploadArticleImageService {
    async execute({ articleId, userId, file }) {
        if (!file) {
            throw new Error("Arquivo obrigatorio");
        }
        const id = Number(articleId);
        const article = await prisma_1.prisma.article.findFirst({
            where: {
                article_id: id,
                user_id: userId,
            },
        });
        if (!article) {
            throw new Error("Artigo nao encontrado");
        }
        const hash = crypto_1.default.randomBytes(10).toString("hex");
        const extension = path_1.default.extname(file.originalname).toLowerCase();
        const fileName = `${hash}${extension}`;
        const uploadDir = path_1.default.join(process.cwd(), "uploads", "wiki-images");
        const filePath = path_1.default.join(uploadDir, fileName);
        await promises_1.default.mkdir(uploadDir, { recursive: true });
        await promises_1.default.writeFile(filePath, file.buffer);
        return prisma_1.prisma.image.create({
            data: {
                image_id: await this.nextImageId(),
                file_name: fileName,
                path: `/uploads/wiki-images/${fileName}`,
                caption: file.originalname,
                alt_text: file.originalname,
                article_id: id,
            },
        });
    }
    async nextImageId() {
        const lastImage = await prisma_1.prisma.image.findFirst({
            orderBy: { image_id: "desc" },
            select: { image_id: true },
        });
        return (lastImage?.image_id ?? 0) + 1;
    }
}
exports.UploadArticleImageService = UploadArticleImageService;
