import { z } from 'zod';
import { prisma } from '../utils/prisma.js';
import { generateAuditLog } from '../utils/auth.js';

const createChecklistSchema = z.object({
  name: z.string().min(2),
  description: z.string().optional(),
  rideType: z.string().min(2),
  version: z.string().min(1),
  frequency: z.enum(['DAILY', 'WEEKLY', 'MONTHLY', 'QUARTERLY', 'YEARLY', 'CUSTOM']),
  status: z.string().default('active'),
  sections: z.any(),
  approvedBy: z.string().optional(),
});

const updateChecklistSchema = createChecklistSchema.partial();

export const checklistsController = {
  async list(req, res, next) {
    try {
      const { status, rideType, search, page = 1, limit = 50 } = req.query;
      const where = { companyId: req.user.companyId };
      if (status) where.status = status;
      if (rideType) where.rideType = rideType;
      if (search) {
        where.OR = [
          { name: { contains: search, mode: 'insensitive' } },
          { description: { contains: search, mode: 'insensitive' } },
        ];
      }
      const templates = await prisma.checklistTemplate.findMany({
        where,
        skip: (Number(page) - 1) * Number(limit),
        take: Number(limit),
        orderBy: { createdAt: 'desc' },
      });
      const total = await prisma.checklistTemplate.count({ where });
      return res.json({ success: true, data: templates, total, page: Number(page), limit: Number(limit) });
    } catch (error) {
      next(error);
    }
  },

  async get(req, res, next) {
    try {
      const { id } = req.params;
      const template = await prisma.checklistTemplate.findFirst({
        where: { id, companyId: req.user.companyId },
      });
      if (!template) {
        return res.status(404).json({ success: false, message: 'Checklist template not found', code: 'NOT_FOUND' });
      }
      return res.json({ success: true, data: template });
    } catch (error) {
      next(error);
    }
  },

  async create(req, res, next) {
    try {
      const data = createChecklistSchema.parse(req.body);
      const template = await prisma.checklistTemplate.create({
        data: {
          ...data,
          companyId: req.user.companyId,
          createdById: req.user.id,
        },
      });
      await prisma.auditLog.create({
        data: generateAuditLog(req.user, 'CREATE', 'checklistTemplate', template.id, template.name, data, req),
      });
      return res.status(201).json({ success: true, data: template });
    } catch (error) {
      next(error);
    }
  },

  async update(req, res, next) {
    try {
      const { id } = req.params;
      const data = updateChecklistSchema.parse(req.body);
      const template = await prisma.checklistTemplate.findFirst({
        where: { id, companyId: req.user.companyId },
      });
      if (!template) {
        return res.status(404).json({ success: false, message: 'Checklist template not found', code: 'NOT_FOUND' });
      }
      const updated = await prisma.checklistTemplate.update({
        where: { id },
        data,
      });
      await prisma.auditLog.create({
        data: generateAuditLog(req.user, 'UPDATE', 'checklistTemplate', updated.id, updated.name, data, req),
      });
      return res.json({ success: true, data: updated });
    } catch (error) {
      next(error);
    }
  },
};
