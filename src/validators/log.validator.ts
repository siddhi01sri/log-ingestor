import { z } from 'zod';

const booleanQuerySchema = z.preprocess((value) => {
  if (value === 'true') {
    return true;
  }

  if (value === 'false' || value === undefined) {
    return false;
  }

  return value;
}, z.boolean());

export const createLogSchema = z.object({
  level: z.enum(['debug', 'info', 'warn', 'error']),
  message: z.string().trim().min(1, 'Message is required'),
  resourceId: z.string().trim().min(1, 'resourceId is required'),
  timestamp: z.coerce.date(),
  traceId: z.string().trim().min(1, 'traceId is required'),
  spanId: z.string().trim().min(1, 'spanId is required'),
  commit: z.string().trim().min(1, 'commit is required'),
  metadata: z
    .object({
      parentResourceId: z.string().trim().min(1).optional(),
    })
    .catchall(z.unknown())
    .default({}),
});

export const logQuerySchema = z.object({
  q: z.string().trim().min(1).optional(),
  level: z.enum(['debug', 'info', 'warn', 'error']).optional(),
  message: z.string().trim().min(1).optional(),
  resourceId: z.string().trim().min(1).optional(),
  traceId: z.string().trim().min(1).optional(),
  spanId: z.string().trim().min(1).optional(),
  commit: z.string().trim().min(1).optional(),
  parentResourceId: z.string().trim().min(1).optional(),
  startDate: z.coerce.date().optional(),
  endDate: z.coerce.date().optional(),
  regex: booleanQuerySchema.default(false),
  skip: z.coerce.number().int().min(0).default(0),
  limit: z.coerce.number().int().positive().max(1000).default(100),
});

export type CreateLogInput = z.infer<typeof createLogSchema>;
export type LogQueryInput = z.infer<typeof logQuerySchema>;
