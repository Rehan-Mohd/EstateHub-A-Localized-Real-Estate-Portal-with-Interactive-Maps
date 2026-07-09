import { Router } from 'express';
import { favoritesController } from '../controllers/favorites.controller.js';
import { requireAuth } from '../../../shared/middleware/auth.middleware.js';

const router = Router();

router.get('/', requireAuth, favoritesController.list);
router.post('/:propertyId/toggle', requireAuth, favoritesController.toggle);

export default router;
