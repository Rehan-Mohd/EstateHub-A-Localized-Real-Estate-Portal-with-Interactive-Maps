import { Router } from 'express';
import { propertiesController } from '../controllers/properties.controller.js';
import { requireAuth } from '../../../shared/middleware/auth.middleware.js';

const router = Router();

router.get('/', propertiesController.list);
router.post('/', requireAuth, propertiesController.create);
router.get('/:id', propertiesController.getById);
router.patch('/:id', requireAuth, propertiesController.update);
router.delete('/:id', requireAuth, propertiesController.remove);

export default router;
