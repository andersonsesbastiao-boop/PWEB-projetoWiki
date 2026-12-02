import crypto from "crypto";
import path from "path";
import fs from "fs/promises";
import { prisma } from "../lib/prisma";

interface IRequest {
  articleId: string;
  userId: number;
  file?: {
    originalname: string;
    buffer: Buffer;
  };
}

export class UploadArticleImageService {
  async execute({ articleId, userId, file }: IRequest) {
    if (!file) {
      throw new Error("Arquivo obrigatorio");
    }

    const id = Number(articleId);
    const article = await prisma.article.findFirst({
      where: {
        article_id: id,
        user_id: userId,
      },
    });

    if (!article) {
      throw new Error("Artigo nao encontrado");
    }

    const hash = crypto.randomBytes(10).toString("hex");
    const extension = path.extname(file.originalname).toLowerCase();
    const fileName = `${hash}${extension}`;
    const uploadDir = path.join(process.cwd(), "uploads", "wiki-images");
    const filePath = path.join(uploadDir, fileName);

    await fs.mkdir(uploadDir, { recursive: true });
    await fs.writeFile(filePath, file.buffer);

    return prisma.image.create({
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

  private async nextImageId() {
    const lastImage = await prisma.image.findFirst({
      orderBy: { image_id: "desc" },
      select: { image_id: true },
    });

    return (lastImage?.image_id ?? 0) + 1;
  }
}
