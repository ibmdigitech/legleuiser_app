import { z } from 'zod';
import { prisma } from '../utils/prisma.js';

const auditLogQuerySchema = z.object({
  action: z.string().optional(),
  entity: z.string().optional(),
  search: z.string().optional(),
  page: z.coerce.number().default(1),
  limit: z.coerce.number().default(50),
});

export const auditLogsController = {
  async list(req, res, next) {
    try {
      const { action, entity, search, page, limit } = auditLogQuerySchema.parse(req.query);
      const where = { companyId: req.user.companyId };
      if (action) where.action = action;
      if (entity) where.entity = entity;
      if (search) {
        where.OR = [
          { userName: { contains: search, mode: 'insensitive' } },
          { entityName: { contains: search, mode: 'insensitive' } },
          { entityId: { contains: search, mode: 'insensitive' } },
        ];
      }
      const logs = await prisma.auditLog.findMany({
        where,
        skip: (page - 1) * limit,
        take: limit,
        orderBy: { createdAt: 'desc' },
      });
      const total = await prisma.auditLog.count({ where });
      return res.json({ success: true, data: logs, total, page, limit });
    } catch (error) {
      next(error);
    }
  },
};
