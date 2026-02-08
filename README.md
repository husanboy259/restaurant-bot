# Telegram order bot

Sends restaurant orders (place reservations and food orders) to your Telegram (user ID: 5803735374).

## Setup

1. `npm install`
2. Copy `.env.example` to `.env` if needed. `.env` already has the token and chat ID.
3. Start the bot: `npm start`

The server runs on **http://localhost:3001**. The restaurant app (when `VITE_TELEGRAM_BOT_API_URL=http://localhost:3001` in its `.env`) will send orders here, and this server forwards them to Telegram.

## Run

```bash
cd telegram-bot
npm start
```

Keep this running in a separate terminal while you use the restaurant app. When someone submits an order or reservation, you get a message on Telegram.
