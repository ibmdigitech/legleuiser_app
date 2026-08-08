import { z } from 'zod';
import { prisma } from '../utils/prisma.js';
import { generateAuditLog } from '../utils/auth.js';

const createCertificateSchema = z.object({
  parkId: z.string().uuid(),
  rideId: z.string().uuid(),
  inspectionId: z.string().uuid(),
  inspectionNumber: z.string().min(2),
  issueDate: z.string().datetime(),
  expiryDate: z.string().datetime(),
  inspectorId: z.string().uuid(),
  supervisorId: z.string().uuid().optional(),
  status: z.enum(['ACTIVE', 'EXPIRED', 'PENDING', 'REVOKED']).default('ACTIVE'),
});

export const certificatesController = {
  async list(req, res, next) {
    try {
      const { parkId, rideId, inspectionId, status, search, page = 1, limit = 50 } = req.query;
      const where = { companyId: req.user.companyId };
      if (parkId) where.parkId = parkId;
      if (rideId) where.rideId = rideId;
      if (inspectionId) where.inspectionId = inspectionId;
      if (status) where.status = status;
      if (search) {
        where.OR = [
          { certificateNumber: { contains: search, mode: 'insensitive' } },
          { rideName: { contains: search, mode: 'insensitive' } },
        ];
      }
      const certificates = await prisma.certificate.findMany({
        where,
        skip: (Number(page) - 1) * Number(limit),
        take: Number(limit),
        orderBy: { createdAt: 'desc' },
      });
      const total = await prisma.certificate.count({ where });
      return res.json({ success: true, data: certificates, total, page: Number(page), limit: Number(limit) });
    } catch (error) {
      next(error);
    }
  },

  async get(req, res, next) {
    try {
      const { id } = req.params;
      const certificate = await prisma.certificate.findFirst({
        where: { id, companyId: req.user.companyId },
      });
      if (!certificate) {
        return res.status(404).json({ success: false, message: 'Certificate not found', code: 'NOT_FOUND' });
      }
      return res.json({ success: true, data: certificate });
    } catch (error) {
      next(error);
    }
  },

  async create(req, res, next) {
    try {
      const data = createCertificateSchema.parse(req.body);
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
      const inspector = await prisma.user.findFirst({
        where: { id: data.inspectorId, companyId: req.user.companyId },
      });
      if (!inspector) {
        return res.status(404).json({ success: false, message: 'Inspector not found', code: 'NOT_FOUND' });
      }
      const supervisor = data.supervisorId ? await prisma.user.findFirst({
        where: { id: data.supervisorId, companyId: req.user.companyId },
      }) : null;
      const certificateNumber = `CERT-${new Date().getFullYear()}-${String(Date.now()).slice(-6)}`;
      const certificate = await prisma.certificate.create({
        data: {
          ...data,
          companyId: req.user.companyId,
          parkName: park.name,
          rideName: ride.name,
          certificateNumber,
          inspectorName: inspector.name,
          supervisorName: supervisor?.name || null,
          verificationToken: `token-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
          issueDate: new Date(data.issueDate),
          expiryDate: new Date(data.expiryDate),
        },
      });
      await prisma.auditLog.create({
        data: generateAuditLog(req.user, 'CREATE', 'certificate', certificate.id, certificate.certificateNumber, data, req),
      });
      return res.status(201).json({ success: true, data: certificate });
    } catch (error) {
      next(error);
    }
  },
};
