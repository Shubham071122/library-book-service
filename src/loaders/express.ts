import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { errorHandler } from '../middlewares/errorHandler';
import bookRoutes from '../modules/book/book.route';

export const loadExpress = (app: express.Application) => {
  app.use(helmet());
  app.use(cors());
  app.use(express.json());
  app.use(morgan('dev'));

  // Routes
  app.use('/books', bookRoutes);

  // Global Error Handler
  app.use(errorHandler);
};
