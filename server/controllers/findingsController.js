import { z } from 'zod';
import { prisma } from '../utils/prisma.js';
import { generateAuditLog } from '../utils/auth.js';

const createFindingSchema = z.object({
  parkId: z.string().uuid(),
  rideId: z.string().uuid(),
  inspectionId: z.string().uuid(),
  checklistItemId: z.string().optional(),
  category: z.string().min(2),
  description: z.string().min(5),
  severity: z.enum(['CRITICAL', 'HIGH', 'MEDIUM', 'LOW', 'PASS']),
  photoUrl: z.string().url(),
  recommendation: z.string().min(5),
  correctiveAction: z.string().min(5),
  responsiblePersonId: z.string().uuid(),
  dueDate: z.string().datetime(),
  targetDate: z.string().datetime().optional(),
  aiDefectTag: z.string().optional(),
  aiConfidence: z.number().optional(),
});

const updateFindingSchema = createFindingSchema.partial().omit({ parkId: true, rideId: true, inspectionId: true });

export const findingsController = {
  async list(req, res, next) {
    try {
      const { parkId, rideId, inspectionId, status, severity, search, page = 1, limit = 50 } = req.query;
      const where = { companyId: req.user.companyId };
      if (parkId) where.parkId = parkId;
      if (rideId) where.rideId = rideId;
      if (inspectionId) where.inspectionId = inspectionId;
      if (status) where.status = status;
      if (severity) where.severity = severity;
      if (search) {
        where.OR = [
          { findingNumber: { contains: search, mode: 'insensitive' } },
          { description: { contains: search, mode: 'insensitive' } },
          { rideName: { contains: search, mode: 'insensitive' } },
        ];
      }
      const findings = await prisma.finding.findMany({
        where,
        skip: (Number(page) - 1) * Number(limit),
        take: Number(limit),
        orderBy: { createdAt: 'desc' },
      });
      const total = await prisma.finding.count({ where });
      return res.json({ success: true, data: findings, total, page: Number(page), limit: Number(limit) });
    } catch (error) {
      next(error);
    }
  },

  async get(req, res, next) {
    try {
      const { id } = req.params;
      const finding = await prisma.finding.findFirst({
        where: { id, companyId: req.user.companyId },
      });
      if (!finding) {
        return res.status(404).json({ success: false, message: 'Finding not found', code: 'NOT_FOUND' });
      }
      return res.json({ success: true, data: finding });
    } catch (error) {
      next(error);
    }
  },

  async create(req, res, next) {
    try {
      const data = createFindingSchema.parse(req.body);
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
      const inspection = await prisma.inspection.findFirst({
        where: { id: data.inspectionId, companyId: req.user.companyId },
      });
      if (!inspection) {
        return res.status(404).json({ success: false, message: 'Inspection not found', code: 'NOT_FOUND' });
      }
      const person = await prisma.user.findFirst({
        where: { id: data.responsiblePersonId, companyId: req.user.companyId },
      });
      if (!person) {
        return res.status(404).json({ success: false, message: 'Responsible person not found', code: 'NOT_FOUND' });
      }
      const findingNumber = `FND-${new Date().getFullYear()}-${String(Date.now()).slice(-6)}`;
      const finding = await prisma.finding.create({
        data: {
          ...data,
          companyId: req.user.companyId,
          parkName: park.name,
          rideName: ride.name,
          findingNumber,
          responsiblePersonName: person.name,
          status: 'OPEN',
          dueDate: new Date(data.dueDate),
          targetDate: data.targetDate ? new Date(data.targetDate) : null,
        },
      });
      await prisma.auditLog.create({
        data: generateAuditLog(req.user, 'CREATE', 'finding', finding.id, finding.findingNumber, data, req),
      });
      return res.status(201).json({ success: true, data: finding });
    } catch (error) {
      next(error);
    }
  },

  async update(req, res, next) {
    try {
      const { id } = req.params;
      const data = updateFindingSchema.parse(req.body);
      const finding = await prisma.finding.findFirst({
        where: { id, companyId: req.user.companyId },
      });
      if (!finding) {
        return res.status(404).json({ success: false, message: 'Finding not found', code: 'NOT_FOUND' });
      }
      const updated = await prisma.finding.update({
        where: { id },
        data,
      });
      await prisma.auditLog.create({
        data: generateAuditLog(req.user, 'UPDATE', 'finding', updated.id, updated.findingNumber, data, req),
      });
      return res.json({ success: true, data: updated });
    } catch (error) {
      next(error);
    }
  },
};
