import { Router } from 'express';
import { appointmentsController } from '../controllers/appointments.controller.js';
import { requireAuth } from '../../../shared/middleware/auth.middleware.js';

const router = Router();

router.get('/', requireAuth, appointmentsController.list);
router.post('/', requireAuth, appointmentsController.create);
router.patch('/:id', requireAuth, appointmentsController.update);
router.delete('/:id', requireAuth, appointmentsController.remove);

export default router;
