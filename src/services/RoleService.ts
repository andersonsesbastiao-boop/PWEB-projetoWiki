import { prisma } from "../prisma/client";
export class RoleService {
  async create(data: { name: string; description?: string }) {
    return (prisma as any).role.create({
      data: {
        name: data.name,
        description: data.description,
      },
    });
  }
  async list() {
    return (prisma as any).role.findMany({
      include: { permissions: { include: { permission: true } } },
    });
  }
  async addPermission(roleId: number, permissionId: number) {
    return (prisma as any).role.update({
      where: { id: roleId },
      data: {
        permissions: {
          create: { permission: { connect: { id: permissionId } } },
        },
      },
    });
  }
  async assignRoleToUser(userId: number, roleId: number) {
    return prisma.user.update({ where: { id: userId } as any, data: { roleId } });
  }
}