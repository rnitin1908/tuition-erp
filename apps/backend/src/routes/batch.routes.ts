import { Router } from 'express';
import * as batchController from '../controllers/batch.controller';

const router = Router();

router.get('/', batchController.getAllBatches);
router.get('/:id', batchController.getBatchById);
router.post('/', batchController.createBatch);
router.put('/:id', batchController.updateBatch);
router.delete('/:id', batchController.deleteBatch);

export default router;
