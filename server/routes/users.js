import { Router } from 'express';
import { usersController } from '../controllers/usersController.js';
import { requireAuth, requireRole } from '../middleware/auth.js';

const router = Router();

router.use(requireAuth);

router.get('/', requireRole('ADMIN', 'SUPERVISOR'), usersController.list);
router.get('/:id', requireRole('ADMIN', 'SUPERVISOR'), usersController.get);
router.post('/', requireRole('ADMIN'), usersController.create);
router.put('/:id', requireRole('ADMIN'), usersController.update);

export default router;
