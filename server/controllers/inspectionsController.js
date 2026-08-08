import { z } from 'zod';
import { prisma } from '../utils/prisma.js';
import { generateAuditLog } from '../utils/auth.js';

const createInspectionSchema = z.object({
  parkId: z.string().uuid(),
  rideId: z.string().uuid(),
  templateId: z.string().min(2),
  templateVersion: z.string().min(1),
  engineerId: z.string().uuid(),
  supervisorId: z.string().uuid().optional(),
  scheduledDate: z.string().datetime(),
  weather: z.string().optional(),
  gps: z.object({ lat: z.number(), lng: z.number() }).optional(),
  notes: z.string().optional(),
});

const updateInspectionSchema = createInspectionSchema.partial().omit({ parkId: true, rideId: true });

export const inspectionsController = {
  async list(req, res, next) {
    try {
      const { parkId, rideId, status, search, page = 1, limit = 50 } = req.query;
      const where = { companyId: req.user.companyId };
      if (parkId) where.parkId = parkId;
      if (rideId) where.rideId = rideId;
      if (status) where.status = status;
      if (search) {
        where.OR = [
          { inspectionNumber: { contains: search, mode: 'insensitive' } },
          { reportNumber: { contains: search, mode: 'insensitive' } },
          { rideName: { contains: search, mode: 'insensitive' } },
          { parkName: { contains: search, mode: 'insensitive' } },
        ];
      }
      const inspections = await prisma.inspection.findMany({
        where,
        skip: (Number(page) - 1) * Number(limit),
        take: Number(limit),
        orderBy: { createdAt: 'desc' },
      });
      const total = await prisma.inspection.count({ where });
      return res.json({ success: true, data: inspections, total, page: Number(page), limit: Number(limit) });
    } catch (error) {
      next(error);
    }
  },

  async get(req, res, next) {
    try {
      const { id } = req.params;
      const inspection = await prisma.inspection.findFirst({
        where: { id, companyId: req.user.companyId },
      });
      if (!inspection) {
        return res.status(404).json({ success: false, message: 'Inspection not found', code: 'NOT_FOUND' });
      }
      return res.json({ success: true, data: inspection });
    } catch (error) {
      next(error);
    }
  },

  async create(req, res, next) {
    try {
      const data = createInspectionSchema.parse(req.body);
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
      const engineer = await prisma.user.findFirst({
        where: { id: data.engineerId, companyId: req.user.companyId },
      });
      if (!engineer) {
        return res.status(404).json({ success: false, message: 'Engineer not found', code: 'NOT_FOUND' });
      }
      const supervisor = data.supervisorId ? await prisma.user.findFirst({
        where: { id: data.supervisorId, companyId: req.user.companyId },
      }) : null;
      const inspectionNumber = `INS-${new Date().getFullYear()}-${String(Date.now()).slice(-6)}`;
      const reportNumber = `REP-${new Date().getFullYear()}-${String(Date.now()).slice(-6)}`;
      const inspection = await prisma.inspection.create({
        data: {
          ...data,
          companyId: req.user.companyId,
          parkName: park.name,
          rideName: ride.name,
          inspectionNumber,
          reportNumber,
          engineerName: engineer.name,
          supervisorName: supervisor?.name || null,
          status: 'ASSIGNED',
          assignedDate: new Date(),
          overallStatus: 'PASSED',
          riskLevel: 'PASS',
          checklist: [],
          findings: [],
          recommendedActions: [],
          photos: [],
          syncStatus: 'SYNCED',
          scheduledDate: new Date(data.scheduledDate),
        },
      });
      await prisma.auditLog.create({
        data: generateAuditLog(req.user, 'CREATE', 'inspection', inspection.id, inspection.inspectionNumber, data, req),
      });
      return res.status(201).json({ success: true, data: inspection });
    } catch (error) {
      next(error);
    }
  },

  async update(req, res, next) {
    try {
      const { id } = req.params;
      const data = updateInspectionSchema.parse(req.body);
      const inspection = await prisma.inspection.findFirst({
        where: { id, companyId: req.user.companyId },
      });
      if (!inspection) {
        return res.status(404).json({ success: false, message: 'Inspection not found', code: 'NOT_FOUND' });
      }
      const updated = await prisma.inspection.update({
        where: { id },
        data,
      });
      await prisma.auditLog.create({
        data: generateAuditLog(req.user, 'UPDATE', 'inspection', updated.id, updated.inspectionNumber, data, req),
      });
      return res.json({ success: true, data: updated });
    } catch (error) {
      next(error);
    }
  },
};
