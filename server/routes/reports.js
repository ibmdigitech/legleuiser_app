import { Router } from 'express';
import { reportsController } from '../controllers/reportsController.js';
import { requireAuth, requireRole } from '../middleware/auth.js';

const router = Router();

router.use(requireAuth);

router.get('/', reportsController.list);
router.get('/:id', reportsController.get);
router.post('/', requireRole('ADMIN', 'SUPERVISOR'), reportsController.create);

export default router;
