import { z } from 'zod';
import { prisma } from '../utils/prisma.js';
import { generateAuditLog, hashPassword } from '../utils/auth.js';

const createUserSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  name: z.string().min(2),
  role: z.enum(['ADMIN', 'SUPERVISOR', 'ENGINEER', 'CLIENT']),
  assignedParkIds: z.array(z.string()).default([]),
  specialization: z.string().optional(),
  certifications: z.array(z.string()).default([]),
  phone: z.string().optional(),
  employeeId: z.string().optional(),
  status: z.enum(['ACTIVE', 'INACTIVE', 'SUSPENDED']).default('ACTIVE'),
});

const updateUserSchema = createUserSchema.partial().omit({ password: true, email: true });

export const usersController = {
  async list(req, res, next) {
    try {
      const { role, status, search, page = 1, limit = 50 } = req.query;
      const where = { companyId: req.user.companyId };
      if (role) where.role = role;
      if (status) where.status = status;
      if (search) {
        where.OR = [
          { name: { contains: search, mode: 'insensitive' } },
          { email: { contains: search, mode: 'insensitive' } },
        ];
      }
      const users = await prisma.user.findMany({
        where,
        select: {
          id: true,
          email: true,
          name: true,
          role: true,
          companyId: true,
          avatar: true,
          assignedParkIds: true,
          specialization: true,
          certifications: true,
          phone: true,
          employeeId: true,
          status: true,
          lastLogin: true,
          createdAt: true,
          updatedAt: true,
        },
        skip: (Number(page) - 1) * Number(limit),
        take: Number(limit),
        orderBy: { createdAt: 'desc' },
      });
      const total = await prisma.user.count({ where });
      return res.json({ success: true, data: users, total, page: Number(page), limit: Number(limit) });
    } catch (error) {
      next(error);
    }
  },

  async get(req, res, next) {
    try {
      const { id } = req.params;
      const user = await prisma.user.findFirst({
        where: { id, companyId: req.user.companyId },
        select: {
          id: true,
          email: true,
          name: true,
          role: true,
          companyId: true,
          avatar: true,
          assignedParkIds: true,
          specialization: true,
          certifications: true,
          phone: true,
          employeeId: true,
          status: true,
          lastLogin: true,
          createdAt: true,
          updatedAt: true,
        },
      });
      if (!user) {
        return res.status(404).json({ success: false, message: 'User not found', code: 'NOT_FOUND' });
      }
      return res.json({ success: true, data: user });
    } catch (error) {
      next(error);
    }
  },

  async create(req, res, next) {
    try {
      const data = createUserSchema.parse(req.body);
      const existing = await prisma.user.findUnique({
        where: { email: data.email },
      });
      if (existing) {
        return res.status(409).json({ success: false, message: 'Email already exists', code: 'EMAIL_EXISTS' });
      }
      const passwordHash = await hashPassword(data.password);
      const user = await prisma.user.create({
        data: {
          ...data,
          passwordHash,
          companyId: req.user.companyId,
        },
        select: {
          id: true,
          email: true,
          name: true,
          role: true,
          companyId: true,
          avatar: true,
          assignedParkIds: true,
          specialization: true,
          certifications: true,
          phone: true,
          employeeId: true,
          status: true,
          lastLogin: true,
          createdAt: true,
          updatedAt: true,
        },
      });
      await prisma.auditLog.create({
        data: generateAuditLog(req.user, 'CREATE', 'user', user.id, user.email, data, req),
      });
      return res.status(201).json({ success: true, data: user });
    } catch (error) {
      next(error);
    }
  },

  async update(req, res, next) {
    try {
      const { id } = req.params;
      const data = updateUserSchema.parse(req.body);
      const user = await prisma.user.findFirst({
        where: { id, companyId: req.user.companyId },
      });
      if (!user) {
        return res.status(404).json({ success: false, message: 'User not found', code: 'NOT_FOUND' });
      }
      const updated = await prisma.user.update({
        where: { id },
        data,
        select: {
          id: true,
          email: true,
          name: true,
          role: true,
          companyId: true,
          avatar: true,
          assignedParkIds: true,
          specialization: true,
          certifications: true,
          phone: true,
          employeeId: true,
          status: true,
          lastLogin: true,
          createdAt: true,
          updatedAt: true,
        },
      });
      await prisma.auditLog.create({
        data: generateAuditLog(req.user, 'UPDATE', 'user', updated.id, updated.email, data, req),
      });
      return res.json({ success: true, data: updated });
    } catch (error) {
      next(error);
    }
  },
};
