import { z } from 'zod';
import { prisma } from '../utils/prisma.js';
import { generateAuditLog } from '../utils/auth.js';

const createReportSchema = z.object({
  parkId: z.string().uuid(),
  rideId: z.string().uuid(),
  inspectionId: z.string().uuid(),
  type: z.enum(['INSPECTION', 'FINDING', 'MAINTENANCE', 'CERTIFICATE', 'MONTHLY_SUMMARY', 'CLIENT_SUMMARY']),
  format: z.enum(['PDF', 'EXCEL', 'CSV']),
  url: z.string().url(),
  filters: z.record(z.any()).default({}),
});

export const reportsController = {
  async list(req, res, next) {
    try {
      const { parkId, rideId, type, search, page = 1, limit = 50 } = req.query;
      const where = { companyId: req.user.companyId };
      if (parkId) where.parkId = parkId;
      if (rideId) where.rideId = rideId;
      if (type) where.type = type;
      if (search) {
        where.OR = [
          { reportNumber: { contains: search, mode: 'insensitive' } },
          { rideName: { contains: search, mode: 'insensitive' } },
        ];
      }
      const reports = await prisma.report.findMany({
        where,
        skip: (Number(page) - 1) * Number(limit),
        take: Number(limit),
        orderBy: { createdAt: 'desc' },
      });
      const total = await prisma.report.count({ where });
      return res.json({ success: true, data: reports, total, page: Number(page), limit: Number(limit) });
    } catch (error) {
      next(error);
    }
  },

  async get(req, res, next) {
    try {
      const { id } = req.params;
      const report = await prisma.report.findFirst({
        where: { id, companyId: req.user.companyId },
      });
      if (!report) {
        return res.status(404).json({ success: false, message: 'Report not found', code: 'NOT_FOUND' });
      }
      return res.json({ success: true, data: report });
    } catch (error) {
      next(error);
    }
  },

  async create(req, res, next) {
    try {
      const data = createReportSchema.parse(req.body);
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
      const reportNumber = `REP-${new Date().getFullYear()}-${String(Date.now()).slice(-6)}`;
      const report = await prisma.report.create({
        data: {
          ...data,
          companyId: req.user.companyId,
          parkName: park.name,
          rideName: ride.name,
          reportNumber,
          generatedById: req.user.id,
          generatedByName: req.user.name,
          generatedAt: new Date(),
        },
      });
      await prisma.auditLog.create({
        data: generateAuditLog(req.user, 'CREATE', 'report', report.id, report.reportNumber, data, req),
      });
      return res.status(201).json({ success: true, data: report });
    } catch (error) {
      next(error);
    }
  },
};
