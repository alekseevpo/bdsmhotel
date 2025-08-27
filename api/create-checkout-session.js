import 'dotenv/config'
import Stripe from 'stripe'

export default async function handler(req, res) {
  // Quick diagnostics (GET): check env and route is alive
  if (req.method === 'GET') {
    return res.status(200).json({
      ok: true,
      envLoaded: !!process.env.STRIPE_SECRET_KEY,
      mode: process.env.NODE_ENV || 'development',
    })
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  try {
    const raw = req.body ?? {}
    const body = typeof raw === 'string' ? JSON.parse(raw || '{}') : raw
    const { origin, itemName, description, amountEuro, quantity = 1, customerEmail } = body

    if (!process.env.STRIPE_SECRET_KEY) {
      return res.status(500).json({ error: 'Stripe secret key not configured' })
    }
    if (!origin) {
      return res.status(400).json({ error: 'Missing origin' })
    }

    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, { apiVersion: '2023-10-16' })

    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'eur',
            product_data: {
              name: itemName || 'Luxury BDSM Hotel Booking',
              description: description || 'Room booking',
            },
            unit_amount: Math.max(50, Math.round((amountEuro || 1) * 100)),
          },
          quantity,
        },
      ],
      customer_email: customerEmail || undefined,
      success_url: `${origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/checkout/cancel`,
    })

    return res.status(200).json({ url: session.url })
  } catch (error) {
    console.error('Stripe error:', error)
    const message = error?.message || 'Failed to create checkout session'
    const payload =
      process.env.NODE_ENV === 'production'
        ? { error: message }
        : { error: message, stack: String(error?.stack || '') }
    return res.status(500).json(payload)
  }
}
