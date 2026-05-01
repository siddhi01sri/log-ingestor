import { HydratedDocument, Schema, model } from 'mongoose';

export type LogLevel = 'debug' | 'info' | 'warn' | 'error';

export interface LogMetadata {
  parentResourceId?: string;
  [key: string]: unknown;
}

export interface LogEntity {
  level: LogLevel;
  message: string;
  resourceId: string;
  timestamp: Date;
  traceId: string;
  spanId: string;
  commit: string;
  metadata: LogMetadata;
  createdAt: Date;
  updatedAt: Date;
}

export type LogDocument = HydratedDocument<LogEntity>;

const logSchema = new Schema<LogEntity>(
  {
    level: {
      type: String,
      enum: ['debug', 'info', 'warn', 'error'],
      required: true,
      index: true,
    },
    message: {
      type: String,
      required: true,
      trim: true,
    },
    resourceId: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },
    timestamp: {
      type: Date,
      required: true,
      index: true,
    },
    traceId: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },
    spanId: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },
    commit: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },
    metadata: {
      type: Schema.Types.Mixed,
      default: {},
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

logSchema.index({ message: 'text' });
logSchema.index({ level: 1, timestamp: -1 });
logSchema.index({ resourceId: 1, timestamp: -1 });
logSchema.index({ traceId: 1, timestamp: -1 });
logSchema.index({ spanId: 1, timestamp: -1 });
logSchema.index({ commit: 1, timestamp: -1 });
logSchema.index({ 'metadata.parentResourceId': 1, timestamp: -1 });

export const LogModel = model<LogEntity>('Log', logSchema);
