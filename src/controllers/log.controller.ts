import { Request, Response } from 'express';

import { ApiError } from '../middlewares/error.middleware';
import { logService } from '../services/log.service';
import {
  createLogSchema,
  logQuerySchema,
} from '../validators/log.validator';

export const createLog = async (req: Request, res: Response) => {
  const isBatch = Array.isArray(req.body);
  const rawLogs: unknown[] = isBatch ? req.body : [req.body];
  const batchLimit = 1000;

  if (rawLogs.length > batchLimit) {
    throw new ApiError(413, `Batch limit exceeded. Max ${batchLimit} logs per request.`);
  }

  const payload = rawLogs.map((log) => createLogSchema.parse(log));
  const result = await logService.createLogs(payload);

  res.status(201).json(isBatch ? { count: result.length, data: result } : result[0]);
};

export const getLogs = async (req: Request, res: Response) => {
  const query = logQuerySchema.parse(req.query);
  const result = await logService.findLogs(query);

  res.status(200).json(result);
};

export const getLogById = async (req: Request, res: Response) => {
  const log = await logService.findLogById(String(req.params.id));

  if (!log) {
    throw new ApiError(404, 'Log not found');
  }

  res.status(200).json(log);
};
