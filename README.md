# Laravel + React Starter Kit


## AI-инструменты
Код сгенерирован с помощью Claude (Anthropic), доработан и протестирован Feature-тест

# To-Do List на Laravel + React (Inertia.js)

Простое и аккуратное веб-приложение «Список задач» с полным CRUD-функционалом.

## 🚀 Функционал
- ✅ Добавление новых задач.
- ✅ Отметка выполненных задач (чекбокс с белым контуром).
- ✅ Удаление задач из списка.
- ✅ Сохранение задач в базе данных (данные не пропадают после обновления страницы).
- ✅ Валидация ввода и уведомления (Toasts) о действиях.

## 🛠️ Стек технологий
- **Backend:** PHP 8.3, Laravel 13, SQLite (по умолчанию)
- **Frontend:** React 19, TypeScript, Inertia.js, Vite
- **UI:** Tailwind CSS 4, Radix UI (shadcn/ui), Lucide Icons, Sonner (тосты)
- **Тестирование:** PHPUnit, Laravel Feature Tests

---

## 💻 Развертывание (Локальный запуск)

### Предварительные требования
Убедись, что у тебя установлены:
- **PHP** версии 8.3 или выше (с расширениями `pdo_sqlite`, `mbstring`, `xml`)
- **Composer**
- **Node.js** (рекомендуется LTS версия 20 или 22) и **npm**

### Пошаговая инструкция

1. **Клонируй репозиторий и перейди в папку проекта:**
   ```bash
   git clone https://github.com/martinim86/To-Do-List-on-Laravel-React.git
   cd To-Do-List-on-Laravel-React
Установи PHP-зависимости:

bash
composer install
Создай файл конфигурации окружения:

bash
cp .env.example .env
(Для Windows PowerShell используй: copy .env.example .env)

Сгенерируй ключ приложения:

bash
php artisan key:generate
Создай базу данных SQLite:
Убедись, что в .env указано DB_CONNECTION=sqlite (это настройка по умолчанию).

bash
touch database/database.sqlite
(Для Windows PowerShell используй: New-Item database/database.sqlite или просто создай пустой файл в папке database)

Примени миграции (создаст таблицу tasks):

bash
php artisan migrate
Установи NPM-зависимости:

bash
npm install
Запусти сборку фронтенда и сервер:
В одном терминале запусти Vite (для разработки):

bash
npm run dev
В другом терминале запусти Laravel-сервер:

bash
php artisan serve
Открой приложение:
Перейди в браузере по адресу: http://localhost:8000/tasks

🧪 Тестирование
В проекте написаны Feature-тесты, покрывающие весь основной сценарий работы с задачами (создание, валидация, переключение статуса, удаление, отображение списка).

Запуск тестов
Для запуска всех тестов выполни:

bash
php artisan test