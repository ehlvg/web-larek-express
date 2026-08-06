import {
  NextFunction, Request, Response,
} from 'express';
import { isCelebrateError } from 'celebrate';

interface AppError extends Error {
  statusCode?: number;
}

interface MongoError extends Error {
  code?: number;
}

const centralErrorHandler = (
  err: AppError,
  _req: Request,
  res: Response,
  _next: NextFunction,
) => {
  if (isCelebrateError(err)) {
    const [detail] = [...err.details.values()];
    const { message } = detail;
    res.status(400).json({ message });
    return;
  }

  const mongoErr = err as MongoError;
  if (mongoErr.code === 11000) {
    res.status(409).json({ message: 'Такой заголовок уже существует' });
    return;
  }

  const statusCode = (err as AppError).statusCode ?? 500;
  const message = statusCode === 500 ? 'Внутренняя ошибка сервера' : err.message;

  res.status(statusCode).json({ message });
};

export default centralErrorHandler;
