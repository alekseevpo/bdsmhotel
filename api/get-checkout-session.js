import 'dotenv/config'
import Stripe from 'stripe'

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  try {
    if (!process.env.STRIPE_SECRET_KEY) {
      return res.status(500).json({ error: 'Stripe secret key not configured' })
    }

    // Support both Vercel-style req.query and fallback to URL parsing
    const query = req.query || Object.fromEntries(new URL(req.url, 'http://localhost').searchParams)
    const sessionId = query.session_id || query.sessionId

    if (!sessionId) {
      return res.status(400).json({ error: 'Missing session_id' })
    }

    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, { apiVersion: '2023-10-16' })

    const session = await stripe.checkout.sessions.retrieve(sessionId)
    const lineItems = await stripe.checkout.sessions.listLineItems(sessionId, { limit: 100 })

    const response = {
      id: session.id,
      payment_status: session.payment_status,
      amount_total: session.amount_total,
      currency: session.currency,
      customer_email: session.customer_email,
      customer_details: session.customer_details || null,
      created: session.created,
      line_items: (lineItems?.data || []).map(item => ({
        id: item.id,
        description: item.description,
        quantity: item.quantity,
        amount_subtotal: item.amount_subtotal,
        amount_total: item.amount_total,
        currency: item.currency,
        price: {
          unit_amount: item.price?.unit_amount || null,
          currency: item.price?.currency || null,
        },
      })),
    }

    return res.status(200).json(response)
  } catch (error) {
    console.error('Get checkout session error:', error)
    const message = error?.message || 'Failed to retrieve session'
    return res.status(500).json({ error: message })
  }
}
