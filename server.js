/**
 * Small server that receives orders from the restaurant app
 * and sends them to Telegram (user 5803735374).
 * Run: node server.js
 * Requires: TELEGRAM_BOT_TOKEN and optionally TELEGRAM_CHAT_ID in .env
 */

require('dotenv').config()
const express = require('express')
const { sendOrder } = require('./sendOrder.js')

const app = express()
const PORT = process.env.PORT || 3001

app.use(express.json())

app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
  if (req.method === 'OPTIONS') return res.sendStatus(200)
  next()
})

app.post('/api/order', async (req, res) => {
  try {
    const { type, data } = req.body || {}
    if (!type || data === undefined) {
      return res.status(400).json({ error: 'Missing type or data' })
    }
    if (type !== 'place' && type !== 'food') {
      return res.status(400).json({ error: 'type must be "place" or "food"' })
    }
    if (type === 'food' && (!data.items || !Array.isArray(data.items))) {
      return res.status(400).json({ error: 'Food order must have items array' })
    }
    await sendOrder(type, data)
    console.log('Sent to Telegram:', type)
    res.json({ ok: true })
  } catch (err) {
    console.error('Send order error:', err.message)
    res.status(500).json({ error: err.message })
  }
})

app.listen(PORT, () => {
  console.log(`Telegram order bot running on http://localhost:${PORT}`)
  if (!process.env.TELEGRAM_BOT_TOKEN) {
    console.warn('Warning: TELEGRAM_BOT_TOKEN not set. Set it in .env')
  }
})
