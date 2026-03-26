import { BookRepository } from './book.repository';
import { CreateBookDto, UpdateBookDto } from './book.dto';
import { AppError } from '../../utils/AppError';
import { Book } from './book.entity';

export class BookService {
  static async create(data: CreateBookDto): Promise<Book> {
    const existingBook = await BookRepository.findByIsbn(data.isbn);
    if (existingBook) {
      throw new AppError('Book with this ISBN already exists', 400);
    }
    const book = BookRepository.create({
      ...data,
      availableCopies: data.totalCopies,
    });
    return BookRepository.save(book);
  }

  static async getAll(): Promise<Book[]> {
    return BookRepository.find();
  }

  static async getById(id: string): Promise<Book> {
    const book = await BookRepository.findOne({ where: { id } });
    if (!book) {
      throw new AppError('Book not found', 404);
    }
    return book;
  }

  static async update(id: string, data: UpdateBookDto): Promise<Book> {
    const book = await this.getById(id);
    Object.assign(book, data);
    // If total copies changed, update available copies carefully
    // Simple logic for demonstration: availableCopies = totalCopies - (oldTotal - oldAvailable)
    if (data.totalCopies !== undefined) {
      const issuedCount = book.totalCopies - book.availableCopies;
      book.availableCopies = data.totalCopies - issuedCount;
      if (book.availableCopies < 0) {
        throw new AppError('Cannot reduce total copies because many are already issued', 400);
      }
    }
    return BookRepository.save(book);
  }

  static async delete(id: string): Promise<void> {
    const book = await this.getById(id);
    await BookRepository.remove(book);
  }

  static async decreaseCopies(id: string): Promise<Book> {
    const book = await this.getById(id);
    if (book.availableCopies <= 0) {
      throw new AppError('No copies available for this book', 400);
    }
    book.availableCopies -= 1;
    return BookRepository.save(book);
  }

  static async increaseCopies(id: string): Promise<Book> {
    const book = await this.getById(id);
    if (book.availableCopies >= book.totalCopies) {
      throw new AppError('All copies are already returned', 400);
    }
    book.availableCopies += 1;
    return BookRepository.save(book);
  }
}
