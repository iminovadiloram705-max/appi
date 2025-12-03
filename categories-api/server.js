// Шаг 1: Установите необходимые пакеты
// npm init -y
// npm install express body-parser

const express = require('express');
const bodyParser = require('body-parser');

const app = express();
const PORT = 3000;

// Middleware для парсинга JSON
app.use(bodyParser.json());

// Временное хранилище данных (в реальном проекте используйте базу данных)
let categories = [
  { id: 1, title: 'Электроника' },
  { id: 2, title: 'Одежда' },
  { id: 3, title: 'Книги' }
];

let nextId = 4;

// ===========================================
// МАРШРУТЫ API
// ===========================================

// 1. Получить список всех категорий
// GET /api/categories
app.get('/api/categories', (req, res) => {
  res.status(200).json({
    success: true,
    data: categories,
    count: categories.length
  });
});

// 2. Получить одну категорию по ID
// GET /api/categories/:id
app.get('/api/categories/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const category = categories.find(cat => cat.id === id);

  if (!category) {
    return res.status(404).json({
      success: false,
      message: 'Категория не найдена'
    });
  }

  res.status(200).json({
    success: true,
    data: category
  });
});

// 3. Создать новую категорию
// POST /api/categories
app.post('/api/categories', (req, res) => {
  const { title } = req.body;

  // Валидация
  if (!title || title.trim() === '') {
    return res.status(400).json({
      success: false,
      message: 'Поле title обязательно'
    });
  }

  // Создание новой категории
  const newCategory = {
    id: nextId++,
    title: title.trim()
  };

  categories.push(newCategory);

  res.status(201).json({
    success: true,
    message: 'Категория успешно создана',
    data: newCategory
  });
});

// 4. Обновить категорию
// PUT /api/categories/:id
app.put('/api/categories/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { title } = req.body;

  // Валидация
  if (!title || title.trim() === '') {
    return res.status(400).json({
      success: false,
      message: 'Поле title обязательно'
    });
  }

  // Поиск категории
  const categoryIndex = categories.findIndex(cat => cat.id === id);

  if (categoryIndex === -1) {
    return res.status(404).json({
      success: false,
      message: 'Категория не найдена'
    });
  }

  // Обновление категории
  categories[categoryIndex].title = title.trim();

  res.status(200).json({
    success: true,
    message: 'Категория успешно обновлена',
    data: categories[categoryIndex]
  });
});

// 5. Удалить категорию
// DELETE /api/categories/:id
app.delete('/api/categories/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const categoryIndex = categories.findIndex(cat => cat.id === id);

  if (categoryIndex === -1) {
    return res.status(404).json({
      success: false,
      message: 'Категория не найдена'
    });
  }

  // Удаление категории
  const deletedCategory = categories.splice(categoryIndex, 1)[0];

  res.status(200).json({
    success: true,
    message: 'Категория успешно удалена',
    data: deletedCategory
  });
});

// Обработка несуществующих маршрутов
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Маршрут не найден'
  });
});

// Запуск сервера
app.listen(PORT, () => {
  console.log(`Сервер запущен на порту ${PORT}`);
  console.log(`API доступно по адресу: http://localhost:${PORT}/api/categories`);
});

/* 
===========================================
ПРИМЕРЫ ИСПОЛЬЗОВАНИЯ API
===========================================

1. Получить все категории:
   GET http://localhost:3000/api/categories

2. Получить категорию по ID:
   GET http://localhost:3000/api/categories/1

3. Создать новую категорию:
   POST http://localhost:3000/api/categories
   Body (JSON):
   {
     "title": "Спорт"
   }

4. Обновить категорию:
   PUT http://localhost:3000/api/categories/1
   Body (JSON):
   {
     "title": "Электроника и гаджеты"
   }

5. Удалить категорию:
   DELETE http://localhost:3000/api/categories/1

===========================================
ТЕСТИРОВАНИЕ С ПОМОЩЬЮ CURL
===========================================

# Получить все категории
curl http://localhost:3000/api/categories

# Создать категорию
curl -X POST http://localhost:3000/api/categories \
  -H "Content-Type: application/json" \
  -d '{"title":"Спорт"}'

# Обновить категорию
curl -X PUT http://localhost:3000/api/categories/1 \
  -H "Content-Type: application/json" \
  -d '{"title":"Электроника и гаджеты"}'

# Удалить категорию
curl -X DELETE http://localhost:3000/api/categories/1
*/