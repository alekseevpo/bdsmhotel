import Stripe from 'stripe'

async function getRawBody(req) {
  return new Promise((resolve, reject) => {
    try {
      let data = ''
      req.setEncoding('utf8')
      req.on('data', chunk => {
        data += chunk
      })
      req.on('end', () => resolve(data))
      req.on('error', reject)
    } catch (e) {
      reject(e)
    }
  })
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  try {
    if (!process.env.STRIPE_SECRET_KEY) {
      return res.status(500).json({ error: 'Stripe secret key not configured' })
    }

    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, { apiVersion: '2023-10-16' })

    let event
    const sig = req.headers['stripe-signature']
    const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET

    if (webhookSecret && sig) {
      let rawBody = ''
      try {
        rawBody = await getRawBody(req)
      } catch (_) {}
      if (!rawBody) {
        rawBody =
          req.body && typeof req.body === 'string' ? req.body : JSON.stringify(req.body || {})
      }
      try {
        event = stripe.webhooks.constructEvent(rawBody, sig, webhookSecret)
      } catch (err) {
        console.error('Webhook signature verification failed:', err.message)
        return res.status(400).send(`Webhook Error: ${err.message}`)
      }
    } else {
      // Fallback (dev only): trust parsed body
      event = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body
    }

    if (event.type === 'checkout.session.completed') {
      const session = event.data.object
      console.log('Payment completed:', {
        id: session.id,
        email: session.customer_email,
        amount_total: session.amount_total,
        currency: session.currency,
        metadata: session.metadata || {},
      })
      // TODO: mark booking as paid and send emails
    }

    res.status(200).json({ received: true })
  } catch (error) {
    console.error('Webhook handler error:', error)
    res.status(500).json({ error: 'Webhook handler failed' })
  }
}
