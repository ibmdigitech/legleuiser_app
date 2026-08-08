import { getCurrentUser } from '../utils/auth.js';

export async function requireAuth(req, res, next) {
  const user = await getCurrentUser(req);
  if (!user) {
    return res.status(401).json({ success: false, message: 'Unauthorized', code: 'UNAUTHORIZED' });
  }
  req.user = user;
  next();
}

export function requireRole(...allowedRoles) {
  return async (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ success: false, message: 'Unauthorized', code: 'UNAUTHORIZED' });
    }
    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ success: false, message: 'Forbidden', code: 'FORBIDDEN' });
    }
    next();
  };
}

export function requireAdmin(req, res, next) {
  return requireRole('ADMIN')(req, res, next);
}

export function requireSupervisor(req, res, next) {
  return requireRole('SUPERVISOR', 'ADMIN')(req, res, next);
}

export function requireEngineer(req, res, next) {
  return requireRole('ENGINEER', 'SUPERVISOR', 'ADMIN')(req, res, next);
}

export function requireClient(req, res, next) {
  return requireRole('CLIENT', 'ADMIN')(req, res, next);
}
