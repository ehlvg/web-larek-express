import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import path from 'path';
import { PORT, DB_ADDRESS, ORIGIN_ALLOW } from 'config';
import productRouter from 'routes/product';
import orderRouter from 'routes/order';
import { requestLogger, errorLogger } from 'middlewares/logger';
import centralErrorHandler from 'middlewares/errorHandler';
import NotFoundError from 'errors/NotFoundError';

const app = express();

app.use(requestLogger);

app.use(cors({ origin: ORIGIN_ALLOW }));
app.use(express.json());

app.use('/images', express.static(path.join(__dirname, '../public/images')));

app.use('/product', productRouter);
app.use('/order', orderRouter);

app.use((_req, _res, next) => {
  next(new NotFoundError('Маршрут не найден'));
});

app.use(errorLogger);

app.use(centralErrorHandler);

mongoose.connect(DB_ADDRESS)
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Сервер запущен на порту ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Ошибка подключения к MongoDB:', err);
    process.exit(1);
  });
