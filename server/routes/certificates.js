import { Router } from 'express';
import { certificatesController } from '../controllers/certificatesController.js';
import { requireAuth, requireRole } from '../middleware/auth.js';

const router = Router();

router.use(requireAuth);

router.get('/', certificatesController.list);
router.get('/:id', certificatesController.get);
router.post('/', requireRole('ADMIN', 'SUPERVISOR'), certificatesController.create);

export default router;
