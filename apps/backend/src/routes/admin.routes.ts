import { Router } from 'express';
import { AdminController } from '../controllers/admin.controller';
import { authenticate, authorize } from '../middlewares/auth';
import { UserRole } from '@tuition-erp/shared';

const router = Router();
const adminController = new AdminController();

// All routes require Super Admin role
router.use(authenticate, authorize([UserRole.SUPER_ADMIN]));

router.post('/', adminController.createAdmin);
router.get('/', adminController.getAllAdmins);
router.put('/:id', adminController.updateAdmin);
router.delete('/:id', adminController.deleteAdmin);

export const adminRoutes = router;
