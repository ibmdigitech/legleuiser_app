import { Router } from 'express';
import { ridesController } from '../controllers/ridesController.js';
import { requireAuth, requireRole } from '../middleware/auth.js';

const router = Router();

router.use(requireAuth);

router.get('/', ridesController.list);
router.get('/:id', ridesController.get);
router.post('/', requireRole('ADMIN', 'SUPERVISOR'), ridesController.create);
router.put('/:id', requireRole('ADMIN', 'SUPERVISOR'), ridesController.update);
router.delete('/:id', requireRole('ADMIN'), ridesController.remove);

export default router;
