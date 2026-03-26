import { Router } from 'express';
import { BookController } from './book.controller';

const router = Router();

router.route('/')
  .post(BookController.create)
  .get(BookController.getAll);

router.route('/:id')
  .get(BookController.getById)
  .patch(BookController.update)
  .delete(BookController.delete);

router.post('/:id/decrease', BookController.decrease);
router.post('/:id/increase', BookController.increase);

export default router;
