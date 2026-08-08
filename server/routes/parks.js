import { Router } from 'express';
import { parksController } from '../controllers/parksController.js';
import { requireAuth, requireRole } from '../middleware/auth.js';

const router = Router();

router.use(requireAuth);

router.get('/', parksController.list);
router.get('/:id', parksController.get);
router.post('/', requireRole('ADMIN', 'SUPERVISOR'), parksController.create);
router.put('/:id', requireRole('ADMIN', 'SUPERVISOR'), parksController.update);
router.delete('/:id', requireRole('ADMIN'), parksController.remove);

export default router;
