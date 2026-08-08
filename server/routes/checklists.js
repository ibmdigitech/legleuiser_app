import { Router } from 'express';
import { checklistsController } from '../controllers/checklistsController.js';
import { requireAuth, requireRole } from '../middleware/auth.js';

const router = Router();

router.use(requireAuth);

router.get('/', checklistsController.list);
router.get('/:id', checklistsController.get);
router.post('/', requireRole('ADMIN', 'SUPERVISOR'), checklistsController.create);
router.put('/:id', requireRole('ADMIN', 'SUPERVISOR'), checklistsController.update);

export default router;
