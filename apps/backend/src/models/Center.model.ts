import mongoose, { Schema, Document } from 'mongoose';

export interface ICenter extends Document {
  ownerId: mongoose.Types.ObjectId;
  centerName: string;
  address: {
    street?: string;
    city: string;
    state: string;
    pincode: string;
    country: string;
  };
  logo?: string;
  contactEmail?: string;
  contactPhone?: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const CenterSchema = new Schema<ICenter>(
  {
    ownerId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    centerName: {
      type: String,
      required: true,
      trim: true,
    },
    address: {
      street: String,
      city: { type: String, required: true },
      state: { type: String, required: true },
      pincode: { type: String, required: true },
      country: { type: String, default: 'India' },
    },
    logo: {
      type: String,
    },
    contactEmail: {
      type: String,
      lowercase: true,
      trim: true,
    },
    contactPhone: {
      type: String,
      trim: true,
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
CenterSchema.index({ ownerId: 1, isActive: 1 });
CenterSchema.index({ centerName: 1 });

export const Center = mongoose.model<ICenter>('Center', CenterSchema);
