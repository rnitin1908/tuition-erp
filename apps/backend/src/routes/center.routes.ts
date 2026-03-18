import { Router } from 'express';

import {
  createCenter,
  deleteCenter,
  getAllCenters,
  getCenterById,
  updateCenter,
} from '../controllers/center.controller';
import { authenticate } from '../middlewares/auth';

const router = Router();

router.use(authenticate); // Protect all center routes

router.get('/', getAllCenters);
router.get('/:id', getCenterById);
router.post('/', createCenter);
router.put('/:id', updateCenter);
router.delete('/:id', deleteCenter);

export default router;
