import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const app = express();
const PORT = process.env.PORT || 5000;

// Определение __dirname для ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Укажите на папку, где собранное React приложение будет храниться
app.use(express.static(path.join(__dirname, '../note-react/dist')));

// Это будет обрабатывать все запросы и возвращать ваш React приложение
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../note-react/dist/index.html'));
});

// Указываем маршруты, которые должны использоваться до wildcard
// Например, можно добавить здесь другие API маршруты.

// В конце, добавляем wildcard для обработки любых других путей

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
