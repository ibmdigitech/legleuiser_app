import { z } from 'zod';
import { prisma } from '../utils/prisma.js';

const notificationQuerySchema = z.object({
  read: z.enum(['true', 'false', 'all']).default('all'),
  type: z.string().optional(),
  page: z.coerce.number().default(1),
  limit: z.coerce.number().default(50),
});

export const notificationsController = {
  async list(req, res, next) {
    try {
      const { read, type, page, limit } = notificationQuerySchema.parse(req.query);
      const where = {
        userId: req.user.id,
        companyId: req.user.companyId,
      };
      if (read !== 'all') {
        where.read = read === 'true';
      }
      if (type) {
        where.type = type;
      }
      const notifications = await prisma.notification.findMany({
        where,
        skip: (page - 1) * limit,
        take: limit,
        orderBy: { createdAt: 'desc' },
      });
      const total = await prisma.notification.count({ where });
      return res.json({ success: true, data: notifications, total, page, limit });
    } catch (error) {
      next(error);
    }
  },

  async markRead(req, res, next) {
    try {
      const { id } = req.params;
      const notification = await prisma.notification.findFirst({
        where: { id, userId: req.user.id, companyId: req.user.companyId },
      });
      if (!notification) {
        return res.status(404).json({ success: false, message: 'Notification not found', code: 'NOT_FOUND' });
      }
      const updated = await prisma.notification.update({
        where: { id },
        data: { read: true },
      });
      return res.json({ success: true, data: updated });
    } catch (error) {
      next(error);
    }
  },

  async markAllRead(req, res, next) {
    try {
      await prisma.notification.updateMany({
        where: { userId: req.user.id, companyId: req.user.companyId, read: false },
        data: { read: true },
      });
      return res.json({ success: true, message: 'All notifications marked as read' });
    } catch (error) {
      next(error);
    }
  },
};
