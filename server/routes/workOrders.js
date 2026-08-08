import { Router } from 'express';
import { workOrdersController } from '../controllers/workOrdersController.js';
import { requireAuth, requireRole } from '../middleware/auth.js';

const router = Router();

router.use(requireAuth);

router.get('/', workOrdersController.list);
router.get('/:id', workOrdersController.get);
router.post('/', requireRole('ADMIN', 'SUPERVISOR'), workOrdersController.create);
router.put('/:id', requireRole('ADMIN', 'SUPERVISOR'), workOrdersController.update);

export default router;
