import { Router } from 'express';
import { auditLogsController } from '../controllers/auditLogsController.js';
import { requireAuth, requireRole } from '../middleware/auth.js';

const router = Router();

router.use(requireAuth, requireRole('ADMIN'));

router.get('/', auditLogsController.list);

export default router;
