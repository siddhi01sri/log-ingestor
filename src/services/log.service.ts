import { FilterQuery } from 'mongoose';

import { LogEntity, LogModel } from '../models/log.model';
import { CreateLogInput, LogQueryInput } from '../validators/log.validator';

const escapeRegex = (value: string): string =>
  value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const buildFilter = (query: LogQueryInput): FilterQuery<LogEntity> => {
  const filter: FilterQuery<LogEntity> = {};

  const exactFilterFields: Array<keyof Pick<
    LogQueryInput,
    'level' | 'resourceId' | 'traceId' | 'spanId' | 'commit'
  >> = ['level', 'resourceId', 'traceId', 'spanId', 'commit'];

  exactFilterFields.forEach((field) => {
    if (query[field]) {
      filter[field] = query[field];
    }
  });

  if (query.parentResourceId) {
    filter['metadata.parentResourceId'] = query.parentResourceId;
  }

  if (query.message) {
    filter.message = {
      $regex: query.regex ? query.message : escapeRegex(query.message),
      $options: 'i',
    };
  }

  if (query.q) {
    filter.$text = { $search: query.q };
  }

  if (query.startDate || query.endDate) {
    filter.timestamp = {};

    if (query.startDate) {
      filter.timestamp.$gte = query.startDate;
    }

    if (query.endDate) {
      filter.timestamp.$lte = query.endDate;
    }
  }

  return filter;
};

export const logService = {
  createLogs(logs: CreateLogInput[]) {
    return LogModel.insertMany(logs, { ordered: false });
  },

  async findLogs(query: LogQueryInput) {
    const filter = buildFilter(query);
    const projection = query.q ? { score: { $meta: 'textScore' } } : undefined;
    const sort: any = query.q
      ? { score: { $meta: 'textScore' }, timestamp: -1 }
      : { timestamp: -1 };

    const [data, total] = await Promise.all([
      LogModel.find(filter, projection)
        .sort(sort)
        .skip(query.skip)
        .limit(query.limit)
        .lean(),
      LogModel.countDocuments(filter),
    ]);

    return {
      count: data.length,
      total,
      limit: query.limit,
      skip: query.skip,
      data,
    };
  },

  findLogById(id: string) {
    return LogModel.findById(id).lean();
  },
};
