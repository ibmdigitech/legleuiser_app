import { z } from 'zod';
import { prisma } from '../utils/prisma.js';
import { generateAuditLog } from '../utils/auth.js';

const createParkSchema = z.object({
  name: z.string().min(2),
  location: z.string().min(2),
  address: z.string().min(5),
  city: z.string().min(2),
  country: z.string().min(2),
  contactPerson: z.string().min(2),
  contactPhone: z.string().min(5),
  contactEmail: z.string().email(),
  operatingHours: z.string(),
  status: z.enum(['ACTIVE', 'INACTIVE', 'MAINTENANCE']).default('ACTIVE'),
  coordinates: z.object({ lat: z.number(), lng: z.number() }).optional(),
  logo: z.string().optional(),
  images: z.array(z.string()).default([]),
});

const updateParkSchema = createParkSchema.partial();

export const parksController = {
  async list(req, res, next) {
    try {
      const { status, search, page = 1, limit = 50 } = req.query;
      const where = { companyId: req.user.companyId };
      if (status) where.status = status;
      if (search) {
        where.OR = [
          { name: { contains: search, mode: 'insensitive' } },
          { location: { contains: search, mode: 'insensitive' } },
        ];
      }
      const parks = await prisma.park.findMany({
        where,
        skip: (Number(page) - 1) * Number(limit),
        take: Number(limit),
        orderBy: { createdAt: 'desc' },
      });
      const total = await prisma.park.count({ where });
      return res.json({ success: true, data: parks, total, page: Number(page), limit: Number(limit) });
    } catch (error) {
      next(error);
    }
  },

  async get(req, res, next) {
    try {
      const { id } = req.params;
      const park = await prisma.park.findFirst({
        where: { id, companyId: req.user.companyId },
      });
      if (!park) {
        return res.status(404).json({ success: false, message: 'Park not found', code: 'NOT_FOUND' });
      }
      return res.json({ success: true, data: park });
    } catch (error) {
      next(error);
    }
  },

  async create(req, res, next) {
    try {
      const data = createParkSchema.parse(req.body);
      const park = await prisma.park.create({
        data: { ...data, companyId: req.user.companyId },
      });
      await prisma.auditLog.create({
        data: generateAuditLog(req.user, 'CREATE', 'park', park.id, park.name, data, req),
      });
      return res.status(201).json({ success: true, data: park });
    } catch (error) {
      next(error);
    }
  },

  async update(req, res, next) {
    try {
      const { id } = req.params;
      const data = updateParkSchema.parse(req.body);
      const park = await prisma.park.findFirst({
        where: { id, companyId: req.user.companyId },
      });
      if (!park) {
        return res.status(404).json({ success: false, message: 'Park not found', code: 'NOT_FOUND' });
      }
      const updated = await prisma.park.update({
        where: { id },
        data,
      });
      await prisma.auditLog.create({
        data: generateAuditLog(req.user, 'UPDATE', 'park', updated.id, updated.name, data, req),
      });
      return res.json({ success: true, data: updated });
    } catch (error) {
      next(error);
    }
  },

  async remove(req, res, next) {
    try {
      const { id } = req.params;
      const park = await prisma.park.findFirst({
        where: { id, companyId: req.user.companyId },
      });
      if (!park) {
        return res.status(404).json({ success: false, message: 'Park not found', code: 'NOT_FOUND' });
      }
      await prisma.park.delete({ where: { id } });
      await prisma.auditLog.create({
        data: generateAuditLog(req.user, 'DELETE', 'park', id, park.name, {}, req),
      });
      return res.json({ success: true, message: 'Park deleted' });
    } catch (error) {
      next(error);
    }
  },
};
