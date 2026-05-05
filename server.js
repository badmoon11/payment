const mongoose = require('mongoose');
const dotenv = require('dotenv');

// 1. Загружаем переменные из файла .env
dotenv.config();

const app = require('./app');

// 2. Получаем строку подключения. 
// Мы используем условие, чтобы код не падал, если в строке нет заглушки <PASSWORD>
let DB = process.env.DATABASE;

if (DB && process.env.DATABASE_PASSWORD) {
    DB = DB.replace('<PASSWORD>', process.env.DATABASE_PASSWORD);
}

if (!DB) {
    console.error('ОШИБКА: Переменная DATABASE не определена в файле .env');
    process.exit(1);
}

// 3. Подключение к MongoDB
mongoose
    .connect(DB)
    .then(() => {
        console.log('Успешное подключение к базе данных MongoDB!');
    })
    .catch((err) => {
        console.error('Ошибка подключения к базе данных:', err.message);
    });

// 4. Запуск сервера
const port = process.env.PORT || 3000;
app.listen(port, () => {
    console.log(`Сервер запущен и ожидает подключений на http://localhost:${port}`);
});