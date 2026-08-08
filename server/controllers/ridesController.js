import { z } from 'zod';
import { prisma } from '../utils/prisma.js';
import { generateAuditLog } from '../utils/auth.js';

const createRideSchema = z.object({
  parkId: z.string().uuid(),
  name: z.string().min(2),
  rideId: z.string().min(2),
  assetNumber: z.string().min(2),
  qrCodeId: z.string().min(2),
  category: z.enum(['COASTER', 'WATER_SLIDE', 'DROP_TOWER', 'FERRIS_WHEEL', 'FLAT_RIDE', 'KIDDIE_RIDE']),
  manufacturer: z.string().min(2),
  model: z.string().min(2),
  serialNumber: z.string().min(2),
  installationDate: z.string().datetime(),
  commissioningDate: z.string().datetime(),
  location: z.string().min(2),
  capacity: z.number().int().positive(),
  status: z.enum(['OPERATIONAL', 'MAINTENANCE_REQUIRED', 'OUT_OF_SERVICE', 'INSPECTED_TODAY']).default('OPERATIONAL'),
  riskLevel: z.enum(['CRITICAL', 'HIGH', 'MEDIUM', 'LOW', 'PASS']).default('LOW'),
  nextInspection: z.string().datetime(),
  maintenanceDue: z.string().datetime(),
  images: z.array(z.string()).default([]),
  documents: z.array(z.string()).default([]),
  technicalDrawings: z.array(z.string()).default([]),
  manuals: z.array(z.string()).default([]),
  certificates: z.array(z.string()).default([]),
  previousReports: z.array(z.string()).default([]),
  riskScore: z.number().int().min(0).max(100).default(0),
  coordinates: z.object({ lat: z.number(), lng: z.number() }).optional(),
});

const updateRideSchema = createRideSchema.partial().omit({ parkId: true });

export const ridesController = {
  async list(req, res, next) {
    try {
      const { parkId, status, category, search, page = 1, limit = 50 } = req.query;
      const where = { companyId: req.user.companyId };
      if (parkId) where.parkId = parkId;
      if (status) where.status = status;
      if (category) where.category = category;
      if (search) {
        where.OR = [
          { name: { contains: search, mode: 'insensitive' } },
          { assetNumber: { contains: search, mode: 'insensitive' } },
          { serialNumber: { contains: search, mode: 'insensitive' } },
        ];
      }
      const rides = await prisma.ride.findMany({
        where,
        skip: (Number(page) - 1) * Number(limit),
        take: Number(limit),
        orderBy: { createdAt: 'desc' },
      });
      const total = await prisma.ride.count({ where });
      return res.json({ success: true, data: rides, total, page: Number(page), limit: Number(limit) });
    } catch (error) {
      next(error);
    }
  },

  async get(req, res, next) {
    try {
      const { id } = req.params;
      const ride = await prisma.ride.findFirst({
        where: { id, companyId: req.user.companyId },
      });
      if (!ride) {
        return res.status(404).json({ success: false, message: 'Ride not found', code: 'NOT_FOUND' });
      }
      return res.json({ success: true, data: ride });
    } catch (error) {
      next(error);
    }
  },

  async create(req, res, next) {
    try {
      const data = createRideSchema.parse(req.body);
      const park = await prisma.park.findFirst({
        where: { id: data.parkId, companyId: req.user.companyId },
      });
      if (!park) {
        return res.status(404).json({ success: false, message: 'Park not found', code: 'NOT_FOUND' });
      }
      const ride = await prisma.ride.create({
        data: {
          ...data,
          companyId: req.user.companyId,
          parkName: park.name,
          installationDate: new Date(data.installationDate),
          commissioningDate: new Date(data.commissioningDate),
          nextInspection: new Date(data.nextInspection),
          maintenanceDue: new Date(data.maintenanceDue),
        },
      });
      await prisma.auditLog.create({
        data: generateAuditLog(req.user, 'CREATE', 'ride', ride.id, ride.name, data, req),
      });
      return res.status(201).json({ success: true, data: ride });
    } catch (error) {
      next(error);
    }
  },

  async update(req, res, next) {
    try {
      const { id } = req.params;
      const data = updateRideSchema.parse(req.body);
      const ride = await prisma.ride.findFirst({
        where: { id, companyId: req.user.companyId },
      });
      if (!ride) {
        return res.status(404).json({ success: false, message: 'Ride not found', code: 'NOT_FOUND' });
      }
      const updated = await prisma.ride.update({
        where: { id },
        data,
      });
      await prisma.auditLog.create({
        data: generateAuditLog(req.user, 'UPDATE', 'ride', updated.id, updated.name, data, req),
      });
      return res.json({ success: true, data: updated });
    } catch (error) {
      next(error);
    }
  },

  async remove(req, res, next) {
    try {
      const { id } = req.params;
      const ride = await prisma.ride.findFirst({
        where: { id, companyId: req.user.companyId },
      });
      if (!ride) {
        return res.status(404).json({ success: false, message: 'Ride not found', code: 'NOT_FOUND' });
      }
      await prisma.ride.delete({ where: { id } });
      await prisma.auditLog.create({
        data: generateAuditLog(req.user, 'DELETE', 'ride', id, ride.name, {}, req),
      });
      return res.json({ success: true, message: 'Ride deleted' });
    } catch (error) {
      next(error);
    }
  },
};
