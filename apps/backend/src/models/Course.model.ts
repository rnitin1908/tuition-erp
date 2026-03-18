import mongoose, { Schema, Document } from 'mongoose';
import { CourseStatus, Grade } from '@tuition-erp/shared';

export interface ICourse extends Document {
  name: string;
  code: string;
  description?: string;
  teacherId: mongoose.Types.ObjectId;
  grade: Grade;
  subject: string;
  schedule: string;
  startDate: Date;
  endDate?: Date;
  maxStudents?: number;
  fee: number;
  status: CourseStatus;
  createdAt: Date;
  updatedAt: Date;
}

const CourseSchema = new Schema<ICourse>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    code: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
      trim: true,
    },
    description: {
      type: String,
      trim: true,
    },
    teacherId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    grade: {
      type: String,
      enum: Object.values(Grade),
      required: true,
    },
    subject: {
      type: String,
      required: true,
      trim: true,
    },
    schedule: {
      type: String,
      required: true,
      trim: true,
    },
    startDate: {
      type: Date,
      required: true,
    },
    endDate: {
      type: Date,
    },
    maxStudents: {
      type: Number,
    },
    fee: {
      type: Number,
      required: true,
      min: 0,
    },
    status: {
      type: String,
      enum: Object.values(CourseStatus),
      default: CourseStatus.ACTIVE,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes
CourseSchema.index({ code: 1 });
CourseSchema.index({ teacherId: 1 });
CourseSchema.index({ grade: 1 });
CourseSchema.index({ status: 1 });

export const Course = mongoose.model<ICourse>('Course', CourseSchema);
