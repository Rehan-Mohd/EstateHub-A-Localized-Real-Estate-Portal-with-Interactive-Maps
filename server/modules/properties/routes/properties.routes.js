import { Router } from 'express';
import multer from 'multer';
import { propertiesController } from '../controllers/properties.controller.js';
import { requireAuth } from '../../../shared/middleware/auth.middleware.js';

const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 8 * 1024 * 1024 } });
const router = Router();

router.get('/', propertiesController.list);
router.post('/', requireAuth, upload.array('images', 5), propertiesController.create);
router.get('/:id', propertiesController.getById);
router.patch('/:id', requireAuth, upload.array('images', 5), propertiesController.update);
router.delete('/:id', requireAuth, propertiesController.remove);

export default router;
