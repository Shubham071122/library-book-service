import { Request, Response, NextFunction } from 'express';
import { BookService } from './book.service';

export class BookController {
  static async create(req: Request, res: Response, next: NextFunction) {
    try {
      const book = await BookService.create(req.body);
      res.status(201).json({ status: 'success', data: book });
    } catch (err) {
      next(err);
    }
  }

  static async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const books = await BookService.getAll();
      res.status(200).json({ status: 'success', data: books });
    } catch (err) {
      next(err);
    }
  }

  static async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const book = await BookService.getById(req.params.id);
      res.status(200).json({ status: 'success', data: book });
    } catch (err) {
      next(err);
    }
  }

  static async update(req: Request, res: Response, next: NextFunction) {
    try {
      const book = await BookService.update(req.params.id, req.body);
      res.status(200).json({ status: 'success', data: book });
    } catch (err) {
      next(err);
    }
  }

  static async delete(req: Request, res: Response, next: NextFunction) {
    try {
      await BookService.delete(req.params.id);
      res.status(204).send();
    } catch (err) {
      next(err);
    }
  }

  static async decrease(req: Request, res: Response, next: NextFunction) {
    try {
      const book = await BookService.decreaseCopies(req.params.id);
      res.status(200).json({ status: 'success', data: book });
    } catch (err) {
      next(err);
    }
  }

  static async increase(req: Request, res: Response, next: NextFunction) {
    try {
      const book = await BookService.increaseCopies(req.params.id);
      res.status(200).json({ status: 'success', data: book });
    } catch (err) {
      next(err);
    }
  }
}
