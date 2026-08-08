import { z } from 'zod';
import { prisma } from '../utils/prisma.js';
import { generateAuditLog } from '../utils/auth.js';

const createMaintenanceSchema = z.object({
  parkId: z.string().uuid(),
  rideId: z.string().uuid(),
  type: z.enum(['PREVENTIVE', 'CORRECTIVE', 'PREDICTIVE']),
  frequency: z.enum(['DAILY', 'WEEKLY', 'MONTHLY', 'QUARTERLY', 'YEARLY', 'CUSTOM']),
  description: z.string().min(5),
  assignedToId: z.string().uuid(),
  startDate: z.string().datetime(),
  nextDueDate: z.string().datetime(),
  notes: z.string().optional(),
  partsUsed: z.array(z.string()).default([]),
  cost: z.number().optional(),
});

const updateMaintenanceSchema = createMaintenanceSchema.partial().omit({ parkId: true, rideId: true });

export const maintenanceController = {
  async list(req, res, next) {
    try {
      const { parkId, rideId, status, type, search, page = 1, limit = 50 } = req.query;
      const where = { companyId: req.user.companyId };
      if (parkId) where.parkId = parkId;
      if (rideId) where.rideId = rideId;
      if (status) where.status = status;
      if (type) where.type = type;
      if (search) {
        where.OR = [
          { recordNumber: { contains: search, mode: 'insensitive' } },
          { description: { contains: search, mode: 'insensitive' } },
          { rideName: { contains: search, mode: 'insensitive' } },
        ];
      }
      const records = await prisma.maintenanceRecord.findMany({
        where,
        skip: (Number(page) - 1) * Number(limit),
        take: Number(limit),
        orderBy: { createdAt: 'desc' },
      });
      const total = await prisma.maintenanceRecord.count({ where });
      return res.json({ success: true, data: records, total, page: Number(page), limit: Number(limit) });
    } catch (error) {
      next(error);
    }
  },

  async get(req, res, next) {
    try {
      const { id } = req.params;
      const record = await prisma.maintenanceRecord.findFirst({
        where: { id, companyId: req.user.companyId },
      });
      if (!record) {
        return res.status(404).json({ success: false, message: 'Maintenance record not found', code: 'NOT_FOUND' });
      }
      return res.json({ success: true, data: record });
    } catch (error) {
      next(error);
    }
  },

  async create(req, res, next) {
    try {
      const data = createMaintenanceSchema.parse(req.body);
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
      const recordNumber = `MNT-${new Date().getFullYear()}-${String(Date.now()).slice(-6)}`;
      const record = await prisma.maintenanceRecord.create({
        data: {
          ...data,
          companyId: req.user.companyId,
          parkName: park.name,
          rideName: ride.name,
          recordNumber,
          performedById: assignee.id,
          performedByName: assignee.name,
          status: 'SCHEDULED',
          startDate: new Date(data.startDate),
          nextDueDate: new Date(data.nextDueDate),
        },
      });
      await prisma.auditLog.create({
        data: generateAuditLog(req.user, 'CREATE', 'maintenance', record.id, record.recordNumber, data, req),
      });
      return res.status(201).json({ success: true, data: record });
    } catch (error) {
      next(error);
    }
  },

  async update(req, res, next) {
    try {
      const { id } = req.params;
      const data = updateMaintenanceSchema.parse(req.body);
      const record = await prisma.maintenanceRecord.findFirst({
        where: { id, companyId: req.user.companyId },
      });
      if (!record) {
        return res.status(404).json({ success: false, message: 'Maintenance record not found', code: 'NOT_FOUND' });
      }
      const updated = await prisma.maintenanceRecord.update({
        where: { id },
        data,
      });
      await prisma.auditLog.create({
        data: generateAuditLog(req.user, 'UPDATE', 'maintenance', updated.id, updated.recordNumber, data, req),
      });
      return res.json({ success: true, data: updated });
    } catch (error) {
      next(error);
    }
  },
};
