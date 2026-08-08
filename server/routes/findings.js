import { Router } from 'express';
import { findingsController } from '../controllers/findingsController.js';
import { requireAuth, requireRole } from '../middleware/auth.js';

const router = Router();

router.use(requireAuth);

router.get('/', findingsController.list);
router.get('/:id', findingsController.get);
router.post('/', requireRole('ADMIN', 'SUPERVISOR', 'ENGINEER'), findingsController.create);
router.put('/:id', requireRole('ADMIN', 'SUPERVISOR', 'ENGINEER'), findingsController.update);

export default router;
