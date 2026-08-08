import { Router } from 'express';
import { maintenanceController } from '../controllers/maintenanceController.js';
import { requireAuth, requireRole } from '../middleware/auth.js';

const router = Router();

router.use(requireAuth);

router.get('/', maintenanceController.list);
router.get('/:id', maintenanceController.get);
router.post('/', requireRole('ADMIN', 'SUPERVISOR'), maintenanceController.create);
router.put('/:id', requireRole('ADMIN', 'SUPERVISOR'), maintenanceController.update);

export default router;
