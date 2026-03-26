import { IsString, IsNotEmpty, IsISBN, IsNumber, Min } from 'class-validator';

export class CreateBookDto {
  @IsString()
  @IsNotEmpty()
  title!: string;

  @IsString()
  @IsNotEmpty()
  author!: string;

  @IsISBN()
  isbn!: string;

  @IsNumber()
  @Min(0)
  totalCopies!: number;
}

export class UpdateBookDto {
  @IsString()
  title?: string;

  @IsString()
  author?: string;

  @IsISBN()
  isbn?: string;

  @IsNumber()
  @Min(0)
  totalCopies?: number;
}
