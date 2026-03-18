export enum PaymentStatus {
  PENDING = 'PENDING',
  COMPLETED = 'COMPLETED',
  FAILED = 'FAILED',
  REFUNDED = 'REFUNDED',
}

export enum PaymentMethod {
  CASH = 'CASH',
  CARD = 'CARD',
  BANK_TRANSFER = 'BANK_TRANSFER',
  UPI = 'UPI',
  CHEQUE = 'CHEQUE',
}

export interface Payment {
  id: string;
  studentId: string;
  courseId: string;
  amount: number;
  status: PaymentStatus;
  method: PaymentMethod;
  transactionId?: string;
  paidAt?: Date;
  dueDate: Date;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreatePaymentRequest {
  studentId: string;
  courseId: string;
  amount: number;
  method: PaymentMethod;
  dueDate: string;
  notes?: string;
}

export interface UpdatePaymentRequest {
  status?: PaymentStatus;
  method?: PaymentMethod;
  transactionId?: string;
  paidAt?: string;
  notes?: string;
}
