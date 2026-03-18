import { NextFunction, Request, Response } from 'express';
import { User } from '../models/User.model';
import { UserRole, UserStatus } from '@tuition-erp/shared';
import { hashPassword } from '../utils/password';

export class AdminController {
  async createAdmin(req: Request, res: Response, next: NextFunction) {
    try {
      const { email, password, firstName, lastName, phone } = req.body;

      const existingUser = await User.findOne({ email });
      if (existingUser) {
        return res.status(400).json({
          success: false,
          message: 'User with this email already exists',
        });
      }

      const hashedPassword = await hashPassword(password);

      const admin = await User.create({
        email,
        password: hashedPassword,
        firstName,
        lastName,
        phone,
        role: UserRole.ADMIN,
        status: UserStatus.ACTIVE,
        isEmailVerified: true,
      });

      // Remove password from response
      const adminResponse = admin.toObject();
      delete (adminResponse as any).password;

      res.status(201).json({
        success: true,
        data: adminResponse,
        message: 'Admin created successfully',
      });
    } catch (error) {
      next(error);
    }
  }

  async getAllAdmins(req: Request, res: Response, next: NextFunction) {
    try {
      const admins = await User.find({ role: UserRole.ADMIN })
        .select('-password')
        .sort({ createdAt: -1 });

      res.status(200).json({
        success: true,
        data: admins,
      });
    } catch (error) {
      next(error);
    }
  }

  async updateAdmin(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const updates = req.body;

      // Prevent updating sensitive fields directly
      delete updates.password;
      delete updates.email; // Usually email updates require verification
      delete updates.role; // Prevent changing role via this endpoint

      const admin = await User.findOneAndUpdate(
        { _id: id, role: UserRole.ADMIN },
        { $set: updates },
        { new: true }
      ).select('-password');

      if (!admin) {
        return res.status(404).json({
          success: false,
          message: 'Admin not found',
        });
      }

      res.status(200).json({
        success: true,
        data: admin,
        message: 'Admin updated successfully',
      });
    } catch (error) {
      next(error);
    }
  }

  async deleteAdmin(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;

      const admin = await User.findOneAndDelete({ _id: id, role: UserRole.ADMIN });

      if (!admin) {
        return res.status(404).json({
          success: false,
          message: 'Admin not found',
        });
      }

      res.status(200).json({
        success: true,
        message: 'Admin deleted successfully',
      });
    } catch (error) {
      next(error);
    }
  }
}
