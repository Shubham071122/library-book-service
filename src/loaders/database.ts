import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { config } from '../config';
import { Book } from '../modules/book/book.entity';

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: config.database.host,
  port: config.database.port,
  username: config.database.username,
  password: config.database.password,
  database: config.database.database,
  synchronize: false,
  logging: config.env === 'development',
  entities: [Book],
  migrations: [__dirname + '/../migrations/*.ts'],
  subscribers: [],
  schema: config.database.schema,
});

export const initDB = async () => {
  try {
    await AppDataSource.initialize();
    console.log('Data Source has been initialized!');
  } catch (err) {
    console.error('Error during Data Source initialization', err);
    process.exit(1);
  }
};
