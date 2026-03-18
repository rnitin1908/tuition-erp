import { z } from 'zod';
import { Grade } from '../types/student.types';

export const createStudentSchema = z.object({
  firstName: z.string().min(2, 'First name must be at least 2 characters'),
  lastName: z.string().min(2, 'Last name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().optional(),
  dateOfBirth: z.string().refine((date) => !isNaN(Date.parse(date)), {
    message: 'Invalid date format',
  }),
  grade: z.nativeEnum(Grade),
  address: z.string().optional(),
  emergencyContact: z.string().optional(),
  parentId: z.string().uuid().optional(),
});

export const updateStudentSchema = z.object({
  firstName: z.string().min(2).optional(),
  lastName: z.string().min(2).optional(),
  phone: z.string().optional(),
  dateOfBirth: z.string().refine((date) => !isNaN(Date.parse(date)), {
    message: 'Invalid date format',
  }).optional(),
  grade: z.nativeEnum(Grade).optional(),
  address: z.string().optional(),
  emergencyContact: z.string().optional(),
});
