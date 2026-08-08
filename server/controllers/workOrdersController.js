import { z } from 'zod';
import { prisma } from '../utils/prisma.js';
import { generateAuditLog } from '../utils/auth.js';

const createWorkOrderSchema = z.object({
  parkId: z.string().uuid(),
  rideId: z.string().uuid(),
  findingId: z.string().uuid().optional(),
  description: z.string().min(5),
  priority: z.enum(['CRITICAL', 'HIGH', 'MEDIUM', 'LOW', 'PASS']),
  assignedToId: z.string().uuid(),
  supervisorId: z.string().uuid().optional(),
  partsRequired: z.array(z.string()).default([]),
  estimatedHours: z.number().positive(),
  dueDate: z.string().datetime(),
  targetDate: z.string().datetime().optional(),
  beforePhoto: z.string().url().optional(),
  afterPhoto: z.string().url().optional(),
  completionNotes: z.string().optional(),
});

const updateWorkOrderSchema = createWorkOrderSchema.partial().omit({ parkId: true, rideId: true });

export const workOrdersController = {
  async list(req, res, next) {
    try {
      const { parkId, rideId, status, priority, search, page = 1, limit = 50 } = req.query;
      const where = { companyId: req.user.companyId };
      if (parkId) where.parkId = parkId;
      if (rideId) where.rideId = rideId;
      if (status) where.status = status;
      if (priority) where.priority = priority;
      if (search) {
        where.OR = [
          { jobId: { contains: search, mode: 'insensitive' } },
          { description: { contains: search, mode: 'insensitive' } },
          { rideName: { contains: search, mode: 'insensitive' } },
          { assignedToName: { contains: search, mode: 'insensitive' } },
        ];
      }
      const workOrders = await prisma.workOrder.findMany({
        where,
        skip: (Number(page) - 1) * Number(limit),
        take: Number(limit),
        orderBy: { createdAt: 'desc' },
      });
      const total = await prisma.workOrder.count({ where });
      return res.json({ success: true, data: workOrders, total, page: Number(page), limit: Number(limit) });
    } catch (error) {
      next(error);
    }
  },

  async get(req, res, next) {
    try {
      const { id } = req.params;
      const workOrder = await prisma.workOrder.findFirst({
        where: { id, companyId: req.user.companyId },
      });
      if (!workOrder) {
        return res.status(404).json({ success: false, message: 'Work order not found', code: 'NOT_FOUND' });
      }
      return res.json({ success: true, data: workOrder });
    } catch (error) {
      next(error);
    }
  },

  async create(req, res, next) {
    try {
      const data = createWorkOrderSchema.parse(req.body);
      const park = await prisma.park.findFirst({
        where: { id: data.parkId, companyId: req.user.companyId },
      });
      if (!park) {
        return res.status(404).json({ success: false, message: 'Park not found', code: 'NOT_FOUND' });
      }
      const ride = await prisma.ride.findFirst({
        where: { id: data.rideId, companyId: req.user.companyId },
      });
      if (!ride) {
        return res.status(404).json({ success: false, message: 'Ride not found', code: 'NOT_FOUND' });
      }
      const assignee = await prisma.user.findFirst({
        where: { id: data.assignedToId, companyId: req.user.companyId },
      });
      if (!assignee) {
        return res.status(404).json({ success: false, message: 'Assignee not found', code: 'NOT_FOUND' });
      }
      const jobId = `JOB-${new Date().getFullYear()}-${String(Math.floor(1000 + Math.random() * 9000))}`;
      const workOrder = await prisma.workOrder.create({
        data: {
          ...data,
          companyId: req.user.companyId,
          parkName: park.name,
          rideName: ride.name,
          jobId,
          assignedToName: assignee.name,
          engineerId: assignee.id,
          engineerName: assignee.name,
          status: 'OPEN',
          dueDate: new Date(data.dueDate),
          targetDate: data.targetDate ? new Date(data.targetDate) : null,
        },
      });
      await prisma.auditLog.create({
        data: generateAuditLog(req.user, 'CREATE', 'workOrder', workOrder.id, workOrder.jobId, data, req),
      });
      return res.status(201).json({ success: true, data: workOrder });
    } catch (error) {
      next(error);
    }
  },

  async update(req, res, next) {
    try {
      const { id } = req.params;
      const data = updateWorkOrderSchema.parse(req.body);
      const workOrder = await prisma.workOrder.findFirst({
        where: { id, companyId: req.user.companyId },
      });
      if (!workOrder) {
        return res.status(404).json({ success: false, message: 'Work order not found', code: 'NOT_FOUND' });
      }
      const updated = await prisma.workOrder.update({
        where: { id },
        data,
      });
      await prisma.auditLog.create({
        data: generateAuditLog(req.user, 'UPDATE', 'workOrder', updated.id, updated.jobId, data, req),
      });
      return res.json({ success: true, data: updated });
    } catch (error) {
      next(error);
    }
  },
};
