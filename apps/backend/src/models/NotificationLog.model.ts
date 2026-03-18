import mongoose, { Schema, Document } from 'mongoose';

export interface INotificationLog extends Document {
  to: string; // Email or phone number
  type: 'email' | 'sms' | 'whatsapp' | 'push';
  template: string;
  subject?: string;
  content: string;
  variables?: Record<string, any>;
  status: 'pending' | 'sent' | 'failed' | 'delivered' | 'read';
  response?: any;
  errorMessage?: string;
  centerId?: mongoose.Types.ObjectId;
  userId?: mongoose.Types.ObjectId;
  relatedEntity?: {
    entityType: 'Invoice' | 'Payment' | 'Attendance' | 'Batch' | 'Student';
    entityId: mongoose.Types.ObjectId;
  };
  sentAt?: Date;
  deliveredAt?: Date;
  readAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const NotificationLogSchema = new Schema<INotificationLog>(
  {
    to: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },
    type: {
      type: String,
      required: true,
      enum: ['email', 'sms', 'whatsapp', 'push'],
      index: true,
    },
    template: {
      type: String,
      required: true,
      trim: true,
    },
    subject: {
      type: String,
      trim: true,
    },
    content: {
      type: String,
      required: true,
    },
    variables: {
      type: Schema.Types.Mixed,
    },
    status: {
      type: String,
      required: true,
      enum: ['pending', 'sent', 'failed', 'delivered', 'read'],
      default: 'pending',
      index: true,
    },
    response: {
      type: Schema.Types.Mixed,
    },
    errorMessage: {
      type: String,
    },
    centerId: {
      type: Schema.Types.ObjectId,
      ref: 'Center',
      index: true,
    },
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      index: true,
    },
    relatedEntity: {
      entityType: {
        type: String,
        enum: ['Invoice', 'Payment', 'Attendance', 'Batch', 'Student'],
      },
      entityId: {
        type: Schema.Types.ObjectId,
      },
    },
    sentAt: {
      type: Date,
    },
    deliveredAt: {
      type: Date,
    },
    readAt: {
      type: Date,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes
NotificationLogSchema.index({ centerId: 1, status: 1 });
NotificationLogSchema.index({ type: 1, status: 1 });
NotificationLogSchema.index({ createdAt: -1 });
NotificationLogSchema.index({ 'relatedEntity.entityType': 1, 'relatedEntity.entityId': 1 });

export const NotificationLog = mongoose.model<INotificationLog>(
  'NotificationLog',
  NotificationLogSchema
);
