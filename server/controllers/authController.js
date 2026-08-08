import { z } from 'zod';
import { verifyPassword, hashPassword, generateAuditLog, getCurrentUser } from '../utils/auth.js';
import { prisma } from '../utils/prisma.js';
import { generateSessionToken } from '../utils/auth.js';

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

const registerSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  name: z.string().min(2),
  companyName: z.string().min(2),
  role: z.enum(['ADMIN', 'SUPERVISOR', 'ENGINEER', 'CLIENT']).default('CLIENT'),
});

export const authController = {
  async login(req, res, next) {
    try {
      const { email, password } = loginSchema.parse(req.body);

      const user = await prisma.user.findUnique({
        where: { email },
        include: { company: true },
      });

      if (!user || user.status !== 'ACTIVE') {
        return res.status(401).json({
          success: false,
          message: 'Invalid email or password',
          code: 'INVALID_CREDENTIALS',
        });
      }

      const isValid = await verifyPassword(password, user.passwordHash);
      if (!isValid) {
        return res.status(401).json({
          success: false,
          message: 'Invalid email or password',
          code: 'INVALID_CREDENTIALS',
        });
      }

      const sessionToken = generateSessionToken();
      req.session.userId = user.id;
      req.session.token = sessionToken;

      await prisma.user.update({
        where: { id: user.id },
        data: { lastLogin: new Date() },
      });

      const auditData = generateAuditLog(user, 'LOGIN', 'user', user.id, user.email, {}, req);
      await prisma.auditLog.create({ data: auditData });

      const { passwordHash: _passwordHash, ...safeUser } = user;
      return res.json({
        success: true,
        user: safeUser,
        token: sessionToken,
      });
    } catch (error) {
      next(error);
    }
  },

  async logout(req, res, next) {
    try {
      const user = req.user;
      if (user) {
        const auditData = generateAuditLog(user, 'LOGOUT', 'user', user.id, user.email, {}, req);
        await prisma.auditLog.create({ data: auditData });
      }

      req.session.destroy(() => {});
      return res.json({ success: true, message: 'Logged out successfully' });
    } catch (error) {
      next(error);
    }
  },

  async me(req, res, next) {
    try {
      const user = await getCurrentUser(req);
      if (!user) {
        return res.status(401).json({
          success: false,
          message: 'Unauthorized',
          code: 'UNAUTHORIZED',
        });
      }

      const { passwordHash: _passwordHash, ...safeUser } = user;
      return res.json({ success: true, user: safeUser });
    } catch (error) {
      next(error);
    }
  },

  async register(req, res, next) {
    try {
      const data = registerSchema.parse(req.body);

      const existing = await prisma.user.findUnique({
        where: { email: data.email },
      });

      if (existing) {
        return res.status(409).json({
          success: false,
          message: 'Email already registered',
          code: 'EMAIL_EXISTS',
        });
      }

      let company = await prisma.company.findFirst({
        where: { name: data.companyName },
      });

      if (!company) {
        company = await prisma.company.create({
          data: {
            name: data.companyName,
            status: 'ACTIVE',
          },
        });
      }

      const passwordHash = await hashPassword(data.password);

      const user = await prisma.user.create({
        data: {
          email: data.email,
          passwordHash,
          name: data.name,
          role: data.role,
          companyId: company.id,
          status: 'ACTIVE',
        },
        include: { company: true },
      });

      const { passwordHash: _, ...safeUser } = user;

      return res.status(201).json({
        success: true,
        user: safeUser,
        message: 'Account created successfully',
      });
    } catch (error) {
      next(error);
    }
  },
};
