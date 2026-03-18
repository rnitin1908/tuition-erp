import mongoose, { Schema, Document } from 'mongoose';

export interface IPayment extends Document {
  invoiceId: mongoose.Types.ObjectId;
  studentId: mongoose.Types.ObjectId;
  centerId: mongoose.Types.ObjectId;
  amount: number;
  method: 'cash' | 'card' | 'upi' | 'bank_transfer' | 'cheque' | 'other';
  transactionId?: string;
  date: Date;
  status: 'pending' | 'completed' | 'failed' | 'refunded';
  receiptNumber?: string;
  notes?: string;
  receivedBy?: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const PaymentSchema = new Schema<IPayment>(
  {
    invoiceId: {
      type: Schema.Types.ObjectId,
      ref: 'Invoice',
      required: true,
      index: true,
    },
    studentId: {
      type: Schema.Types.ObjectId,
      ref: 'Student',
      required: true,
      index: true,
    },
    centerId: {
      type: Schema.Types.ObjectId,
      ref: 'Center',
      required: true,
      index: true,
    },
    amount: {
      type: Number,
      required: true,
      min: 0,
    },
    method: {
      type: String,
      required: true,
      enum: ['cash', 'card', 'upi', 'bank_transfer', 'cheque', 'other'],
    },
    transactionId: {
      type: String,
      trim: true,
      index: true,
    },
    date: {
      type: Date,
      required: true,
      default: Date.now,
      index: true,
    },
    status: {
      type: String,
      enum: ['pending', 'completed', 'failed', 'refunded'],
      default: 'completed',
    },
    receiptNumber: {
      type: String,
      trim: true,
      unique: true,
      sparse: true,
    },
    notes: {
      type: String,
      trim: true,
    },
    receivedBy: {
      type: Schema.Types.ObjectId,
      ref: 'User',
    },
  },
  {
    timestamps: true,
  }
);

// Indexes

PaymentSchema.index({ studentId: 1, date: -1 });
PaymentSchema.index({ centerId: 1, date: -1 });
PaymentSchema.index({ method: 1 });
PaymentSchema.index({ createdAt: -1 });

// Auto-generate receipt number
PaymentSchema.pre('save', async function (next) {
  if (this.isNew && !this.receiptNumber && this.status === 'completed') {
    const count = await mongoose.model('Payment').countDocuments();
    const year = new Date().getFullYear();
    this.receiptNumber = `RCP-${year}-${String(count + 1).padStart(6, '0')}`;
  }
  next();
});

export const Payment = mongoose.model<IPayment>('Payment', PaymentSchema);
