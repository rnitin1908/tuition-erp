export enum StudentStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
  SUSPENDED = 'SUSPENDED',
}

export interface Student {
  id: string;
  _id?: string;
  userId?: string;
  name: string;
  email?: string;
  phone: string;
  parentName: string;
  parentPhone: string;
  parentEmail?: string;
  rollNumber?: string;
  grade?: string;
  status: StudentStatus;
  isActive: boolean; // Computed from status or kept for backward compat
  address?: string;
  admissionDate: Date | string;
  batchId?: string;
  centerId?: string;
  createdAt: Date | string;
  updatedAt: Date | string;
}

export interface CreateStudentRequest {
  name: string;
  email?: string;
  phone: string;
  parentName: string;
  parentPhone: string;
  parentEmail?: string;
  rollNumber?: string;
  grade?: string;
  address?: string;
  dateOfBirth?: string;
  admissionDate?: string;
  batchId?: string;
  centerId?: string;
}

export interface UpdateStudentRequest extends Partial<CreateStudentRequest> {
  status?: StudentStatus;
}

