# Crypto Roulette — Telegram Mini App (Next.js + MongoDB + TronWeb)

Мини-веб‑приложение под Telegram WebApp в стиле «крипто-рулетки».  
Генерирует TRON адрес (для USDT TRC20), хранит **зашифрованный** приватный ключ в MongoDB, сохраняет спины.

## Быстрый старт

```bash
cp .env.example .env.local
# Отредактируйте переменные в .env.local

npm i
npm run dev
```

Откройте `http://localhost:3000`.  
Для Telegram Mini App укажите этот URL в настройках бота (BotFather → Menu button/Web App).

## Важные ENV
- `MONGODB_URI` — строка подключения к MongoDB
- `MONGODB_DB` — имя базы (по умолчанию `crypto_roulette`)
- `MASTER_KEY` — 32 байта (64 hex). Создать: `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`
- `TRONGRID_FULLHOST` — по умолчанию `https://api.trongrid.io`

## Безопасность
Вы храните зашифрованные приватные ключи → это кастодиальный кошелек. В проде используйте HSM/KeyVault, не логируйте секреты, ограничьте доступ к БД и CI/CD секретам.

## API
- `POST /api/new-address` → `{ address }`
- `POST /api/spin` body: `{ address, ticketValue, tg_user_id? }` → `{ result, idx }`

## Деплой
Подходит Vercel/Render/Railway/Docker. Включите переменные окружения. Если встраиваете в Telegram, убедитесь, что домен доступен по HTTPS.
