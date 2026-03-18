import mongoose, { Schema, Document } from 'mongoose';

export interface IFeeStructure extends Document {
  batchId: mongoose.Types.ObjectId;
  centerId: mongoose.Types.ObjectId;
  amount: number;
  frequency: 'monthly' | 'quarterly' | 'halfYearly' | 'yearly' | 'oneTime';
  lateFee?: number;
  description?: string;
  isActive: boolean;
  effectiveFrom: Date;
  effectiveTo?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const FeeStructureSchema = new Schema<IFeeStructure>(
  {
    batchId: {
      type: Schema.Types.ObjectId,
      ref: 'Batch',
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
    frequency: {
      type: String,
      required: true,
      enum: ['monthly', 'quarterly', 'halfYearly', 'yearly', 'oneTime'],
      default: 'monthly',
    },
    lateFee: {
      type: Number,
      default: 0,
      min: 0,
    },
    description: {
      type: String,
      trim: true,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    effectiveFrom: {
      type: Date,
      required: true,
      default: Date.now,
    },
    effectiveTo: {
      type: Date,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes
FeeStructureSchema.index({ batchId: 1, isActive: 1 });

FeeStructureSchema.index({ effectiveFrom: 1, effectiveTo: 1 });

export const FeeStructure = mongoose.model<IFeeStructure>('FeeStructure', FeeStructureSchema);
