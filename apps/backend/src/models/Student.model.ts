import mongoose, { Schema, Document } from 'mongoose';

export interface IStudent extends Document {
  userId?: mongoose.Types.ObjectId;
  name: string;
  phone: string;
  email?: string;
  parentName: string;
  parentPhone: string;
  parentEmail?: string;
  batchId?: mongoose.Types.ObjectId;
  centerId?: mongoose.Types.ObjectId;
  dateOfBirth?: Date;
  address?: string;
  grade?: string;
  rollNumber?: string;
  admissionDate: Date;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const StudentSchema = new Schema<IStudent>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      index: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    phone: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
    },
    parentName: {
      type: String,
      required: true,
      trim: true,
    },
    parentPhone: {
      type: String,
      required: true,
      trim: true,
    },
    parentEmail: {
      type: String,
      trim: true,
      lowercase: true,
    },
    batchId: {
      type: Schema.Types.ObjectId,
      ref: 'Batch',
      required: false,
      index: true,
    },
    centerId: {
      type: Schema.Types.ObjectId,
      ref: 'Center',
      required: false,
      index: true,
    },
    dateOfBirth: {
      type: Date,
    },
    address: {
      type: String,
      trim: true,
    },
    grade: {
      type: String,
      trim: true,
    },
    rollNumber: {
      type: String,
      trim: true,
      unique: true,
      sparse: true,
    },
    admissionDate: {
      type: Date,
      default: Date.now,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes
StudentSchema.index({ centerId: 1, isActive: 1 });

StudentSchema.index({ name: 1 });
StudentSchema.index({ parentPhone: 1 });

export const Student = mongoose.model<IStudent>('Student', StudentSchema);
