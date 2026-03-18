import mongoose, { Schema, Document } from 'mongoose';

export interface ITeacher extends Document {
  userId: mongoose.Types.ObjectId;
  name: string;
  phone: string;
  subjects: string[];
  centerId: mongoose.Types.ObjectId;
  qualifications?: string;
  experience?: number;
  salary?: number;
  joinDate: Date;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const TeacherSchema = new Schema<ITeacher>(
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
    subjects: {
      type: [String],
      required: true,
      default: [],
    },
    centerId: {
      type: Schema.Types.ObjectId,
      ref: 'Center',
      required: true,
      index: true,
    },
    qualifications: {
      type: String,
      trim: true,
    },
    experience: {
      type: Number,
      min: 0,
    },
    salary: {
      type: Number,
      min: 0,
    },
    joinDate: {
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
TeacherSchema.index({ centerId: 1, isActive: 1 });
TeacherSchema.index({ subjects: 1 });
TeacherSchema.index({ name: 1 });

export const Teacher = mongoose.model<ITeacher>('Teacher', TeacherSchema);
