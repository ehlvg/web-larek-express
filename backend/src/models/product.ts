import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Название товара обязательно'],
    unique: true,
    minlength: [2, 'Название должно содержать минимум 2 символа'],
    maxlength: [30, 'Название не должно превышать 30 символов'],
  },
  image: {
    fileName: {
      type: String,
      required: [true, 'Имя файла изображения обязательно'],
    },
    originalName: {
      type: String,
      required: [true, 'Оригинальное имя файла обязательно'],
    },
  },
  category: {
    type: String,
    required: [true, 'Категория товара обязательна'],
  },
  description: {
    type: String,
  },
  price: {
    type: Number,
    default: null,
  },
});

export default mongoose.model('product', productSchema);
