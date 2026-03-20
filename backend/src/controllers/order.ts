import { NextFunction, Request, Response } from 'express';
import Product from 'models/product';
import BadRequestError from 'errors/BadRequestError';

const createOrder = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { items, total } = req.body as { items: string[]; total: number };

    const products = await Product.find({ _id: { $in: items } });

    if (products.length !== items.length) {
      return next(new BadRequestError('Один или несколько продуктов не найдены'));
    }

    const hasNullPrice = products.some((p) => p.price === null);
    if (hasNullPrice) {
      return next(new BadRequestError('Нельзя заказать товар без цены'));
    }

    const calculatedTotal = products.reduce((sum, p) => sum + (p.price as number), 0);
    if (calculatedTotal !== total) {
      return next(new BadRequestError('Сумма заказа не совпадает с суммой товаров'));
    }

    return res.status(201).json({
      id: crypto.randomUUID(),
      total,
    });
  } catch (err) {
    return next(err);
  }
};

export default createOrder;
