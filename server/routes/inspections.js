import { Router } from 'express';
import { inspectionsController } from '../controllers/inspectionsController.js';
import { requireAuth, requireRole } from '../middleware/auth.js';

const router = Router();

router.use(requireAuth);

router.get('/', inspectionsController.list);
router.get('/:id', inspectionsController.get);
router.post('/', requireRole('ADMIN', 'SUPERVISOR', 'ENGINEER'), inspectionsController.create);
router.put('/:id', requireRole('ADMIN', 'SUPERVISOR', 'ENGINEER'), inspectionsController.update);

export default router;
