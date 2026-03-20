import mongoose from 'mongoose';
import path from 'path';
import fs from 'fs';

// Inline the product schema to avoid importing app modules before DB is ready
const productSchema = new mongoose.Schema({
  title: String,
  image: {
    fileName: String,
    originalName: String,
  },
  category: String,
  description: String,
  price: { type: Number, default: null },
});

const Product = mongoose.model('product', productSchema);

const DB_ADDRESS = process.env.DB_ADDRESS || 'mongodb://127.0.0.1:27017/weblarek';

async function seed() {
  const dumpPath = path.resolve(__dirname, '../../.dump/product.json');

  if (!fs.existsSync(dumpPath)) {
    console.error('Файл .dump/product.json не найден');
    process.exit(1);
  }

  const products = JSON.parse(fs.readFileSync(dumpPath, 'utf-8'));

  await mongoose.connect(DB_ADDRESS);
  console.log('Подключились к MongoDB:', DB_ADDRESS);

  await Product.deleteMany({});
  console.log('Коллекция продуктов очищена');

  await Product.insertMany(products);
  console.log(`Добавлено ${products.length} продуктов`);

  await mongoose.disconnect();
  console.log('Готово!');
}

seed().catch((err) => {
  console.error('Ошибка при seed:', err);
  process.exit(1);
});
