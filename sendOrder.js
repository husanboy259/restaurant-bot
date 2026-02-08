/**
 * Sends an order notification to Telegram (user 5803735374).
 * Uses the Bot API; token and chat ID come from env.
 */

const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN
const TELEGRAM_CHAT_ID = process.env.TELEGRAM_CHAT_ID || '5803735374'

const TELEGRAM_API = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`

function formatPlaceOrder(data) {
  return [
    '🪑 New reservation',
    `📅 Date: ${data.date || '-'}`,
    `🕐 Time: ${data.time || '-'}`,
    `👥 Guests: ${data.guests ?? '-'}`,
    data.name ? `👤 Name: ${data.name}` : null,
    data.phone ? `📞 Phone: ${data.phone}` : null,
  ]
    .filter(Boolean)
    .join('\n')
}

function formatFoodOrder(data) {
  const lines = ['🍽 New food order']
  if (data.items && Array.isArray(data.items) && data.items.length > 0) {
    data.items.forEach((item) => {
      const name = String(item.name || '').trim() || 'Item'
      const qty = Number(item.qty) || 1
      const price = Number(item.price) || 0
      lines.push(`• ${name} x${qty} — $${(price * qty).toFixed(2)}`)
    })
    const total = data.items.reduce((sum, i) => sum + Number(i.price || 0) * (Number(i.qty) || 1), 0)
    lines.push(`Total: $${total.toFixed(2)}`)
  } else {
    lines.push('(no items)')
  }
  if (data.notes && String(data.notes).trim()) {
    lines.push(`📝 Notes: ${String(data.notes).trim()}`)
  }
  return lines.join('\n')
}

async function sendOrder(type, data) {
  if (!TELEGRAM_BOT_TOKEN) {
    throw new Error('TELEGRAM_BOT_TOKEN is not set')
  }
  const text = type === 'place' ? formatPlaceOrder(data) : formatFoodOrder(data)
  const payload = {
    chat_id: TELEGRAM_CHAT_ID,
    text,
  }
  const res = await fetch(TELEGRAM_API, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  const json = await res.json()
  if (!json.ok) {
    throw new Error(json.description || 'Telegram API error')
  }
  return json
}

module.exports = { sendOrder, formatPlaceOrder, formatFoodOrder }
