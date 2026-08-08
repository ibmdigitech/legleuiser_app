import { prisma } from './prisma.js';
import bcrypt from 'bcrypt';

export async function hashPassword(password) {
  return bcrypt.hash(password, 10);
}

export async function verifyPassword(password, hash) {
  return bcrypt.compare(password, hash);
}

export async function getCurrentUser(req) {
  const session = req.session;
  if (!session?.userId) return null;

  const user = await prisma.user.findUnique({
    where: { id: session.userId },
    include: { company: true },
  });

  if (!user || user.status !== 'ACTIVE') {
    return null;
  }

  return user;
}

export function generateSessionToken() {
  return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
}

export function sanitizeUser(user) {
  if (!user) return null;
  const { passwordHash, ...rest } = user;
  return rest;
}

export function generateAuditLog(user, action, entity, entityId, entityName, changes, req) {
  return {
    userId: user.id,
    userName: user.name,
    userRole: user.role,
    companyId: user.companyId,
    action,
    entity,
    entityId,
    entityName: entityName || null,
    changes: changes || {},
    ipAddress: req.ip || req.connection.remoteAddress || null,
    userAgent: req.get('user-agent') || null,
    metadata: {},
  };
}
