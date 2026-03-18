import mongoose, { Schema, Document } from 'mongoose';

export interface ISchedule {
  day: 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday';
  startTime: string; // Format: "HH:MM" e.g., "09:00"
  endTime: string; // Format: "HH:MM" e.g., "11:00"
}

export interface IBatch extends Document {
  name: string;
  subject: string;
  teacherId: mongoose.Types.ObjectId;
  centerId: mongoose.Types.ObjectId;
  schedule: ISchedule[];
  capacity?: number;
  enrolledStudents: number;
  fees?: number;
  startDate: Date;
  endDate?: Date;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const ScheduleSchema = new Schema<ISchedule>(
  {
    day: {
      type: String,
      required: true,
      enum: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    },
    startTime: {
      type: String,
      required: true,
      match: /^([01]\d|2[0-3]):([0-5]\d)$/,
    },
    endTime: {
      type: String,
      required: true,
      match: /^([01]\d|2[0-3]):([0-5]\d)$/,
    },
  },
  { _id: false }
);

const BatchSchema = new Schema<IBatch>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    subject: {
      type: String,
      required: true,
      trim: true,
    },
    teacherId: {
      type: Schema.Types.ObjectId,
      ref: 'Teacher',
      required: true,
      index: true,
    },
    centerId: {
      type: Schema.Types.ObjectId,
      ref: 'Center',
      required: true,
      index: true,
    },
    schedule: {
      type: [ScheduleSchema],
      required: true,
      validate: {
        validator: function (v: ISchedule[]) {
          return v && v.length > 0;
        },
        message: 'At least one schedule is required',
      },
    },
    capacity: {
      type: Number,
      min: 1,
    },
    enrolledStudents: {
      type: Number,
      default: 0,
      min: 0,
    },
    fees: {
      type: Number,
      min: 0,
    },
    startDate: {
      type: Date,
      required: true,
      default: Date.now,
    },
    endDate: {
      type: Date,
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
BatchSchema.index({ centerId: 1, isActive: 1 });

BatchSchema.index({ subject: 1 });
BatchSchema.index({ name: 1 });

export const Batch = mongoose.model<IBatch>('Batch', BatchSchema);
