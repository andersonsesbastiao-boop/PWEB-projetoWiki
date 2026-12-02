import * as PrismaClientModule from "@prisma/client";

const prisma = new (PrismaClientModule as any).PrismaClient();

export class PermissionService {
  async create(data: { name: string; description?: string }) {
    return prisma.permission.create({
      data: {
        name: data.name,
        description: data.description,
      },
    });
  }
  async list() {
    return prisma.permission.findMany();
  }
}