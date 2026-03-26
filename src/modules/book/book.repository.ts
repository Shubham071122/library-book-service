import { AppDataSource } from '../../loaders/database';
import { Book } from './book.entity';

export const BookRepository = AppDataSource.getRepository(Book).extend({
  findByIsbn(isbn: string) {
    return this.findOne({ where: { isbn } });
  },
});
