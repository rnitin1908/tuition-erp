import { Grade } from './student.types';

export enum CourseStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
  COMPLETED = 'COMPLETED',
}

export interface Course {
  id: string;
  name: string;
  description?: string;
  teacherId: string;
  grade: Grade;
  subject: string;
  status: CourseStatus;
  startDate: Date;
  endDate?: Date;
  schedule?: string;
  maxStudents?: number;
  fee: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateCourseRequest {
  name: string;
  description?: string;
  teacherId: string;
  grade: Grade;
  subject: string;
  startDate: string;
  endDate?: string;
  schedule?: string;
  maxStudents?: number;
  fee: number;
}

export interface UpdateCourseRequest {
  name?: string;
  description?: string;
  teacherId?: string;
  grade?: Grade;
  subject?: string;
  status?: CourseStatus;
  startDate?: string;
  endDate?: string;
  schedule?: string;
  maxStudents?: number;
  fee?: number;
}

export interface Enrollment {
  id: string;
  studentId: string;
  courseId: string;
  enrolledAt: Date;
  status: 'ACTIVE' | 'COMPLETED' | 'DROPPED';
  createdAt: Date;
  updatedAt: Date;
}
