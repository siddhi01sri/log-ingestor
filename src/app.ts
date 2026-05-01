import cors from 'cors';
import express from 'express';
import morgan from 'morgan';

import {
  createLog,
  getLogById,
  getLogs,
} from './controllers/log.controller';
import { errorMiddleware } from './middlewares/error.middleware';

const app = express();

app.use(cors());
app.use(express.json({ limit: '2mb' }));
app.use(morgan('dev'));

app.get('/health', (_req, res) => {
  res.status(200).json({ status: 'ok' });
});

app.post('/api/logs', createLog);
app.get('/api/logs', getLogs);
app.get('/api/logs/:id', getLogById);

app.use((_req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

app.use(errorMiddleware);

export default app;
