import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateBooksTable1670000000000 implements MigrationInterface {
    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE TABLE "books" (
                "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
                "title" character varying NOT NULL,
                "author" character varying NOT NULL,
                "isbn" character varying NOT NULL,
                "totalCopies" integer NOT NULL,
                "availableCopies" integer NOT NULL,
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
                CONSTRAINT "UQ_isbn" UNIQUE ("isbn"),
                CONSTRAINT "PK_books" PRIMARY KEY ("id")
            )
        `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "books"`);
    }
}
