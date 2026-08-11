import type { APIRoute } from 'astro';
import Stripe from 'stripe';

// Price mapping: trip content ID → Stripe Price ID and payment info
// Kilimanjaro trips ≥$500 use a $500 deposit; local trips pay in full
const TRIP_PRICE_MAP: Record<string, {
  priceId: string;
  isDeposit: boolean;
  depositAmount: number; // in cents
  fullPrice: number;     // in cents, for display
  label: string;
}> = {
  'tanzania-safari-kilimanjaro-2027': {
    priceId: 'price_1TyjyBEGGkJYFhrN08CldlX9', // $500 deposit
    isDeposit: true,
    depositAmount: 50000,
    fullPrice: 775000,
    label: 'Serengeti Safari & Kilimanjaro Summit — Tanzania (Deposit)',
  },
  'forney-creek-backpacking': {
    priceId: 'price_1TyjyGEGGkJYFhrNpaJt5Nsp', // $150 full
    isDeposit: false,
    depositAmount: 0,
    fullPrice: 15000,
    label: 'Backpacking Forney Creek — Great Smoky Mountains',
  },
  'grandfather-mountain-backpacking': {
    priceId: 'price_1TyjyHEGGkJYFhrNEIkF09nB', // $150 full
    isDeposit: false,
    depositAmount: 0,
    fullPrice: 15000,
    label: 'Backpacking Grandfather Mountain State Park',
  },
};

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  const secretKey = import.meta.env.STRIPE_SECRET_KEY;
  if (!secretKey) {
    return new Response(JSON.stringify({ error: 'Stripe is not configured.' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const stripe = new Stripe(secretKey);

  try {
    const body = await request.json();
    const { tripId, travelers, customerEmail, customerName, customerPhone, tripDates } = body;

    // Validate inputs
    if (!tripId || !travelers || !customerEmail || !customerName) {
      return new Response(JSON.stringify({ error: 'Missing required fields.' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const tripConfig = TRIP_PRICE_MAP[tripId];
    if (!tripConfig) {
      return new Response(JSON.stringify({ error: 'Invalid trip selected.' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const travelerCount = Math.max(1, Math.min(12, Number(travelers)));

    // Generate integration_identifier with 8-char random suffix (per API version 2026-03-25.dahlia+)
    const randomSuffix = Array.from({ length: 8 }, () =>
      'abcdefghijklmnopqrstuvwxyz'[Math.floor(Math.random() * 26)]
    ).join('');
    const integrationIdentifier = `allpoints_checkout_${randomSuffix}`;

    // Build the origin URL for redirects
    const origin = new URL(request.url).origin;

    // Create the Checkout Session
    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      line_items: [
        {
          price: tripConfig.priceId,
          quantity: travelerCount,
        },
      ],
      customer_email: customerEmail,
      // Enable automatic payment receipt emails
      payment_intent_data: {
        receipt_email: customerEmail,
        metadata: {
          trip_id: tripId,
          trip_dates: tripDates || '',
          travelers: String(travelerCount),
          customer_name: customerName,
          customer_phone: customerPhone || '',
          payment_type: tripConfig.isDeposit ? 'deposit' : 'full',
        },
      },
      metadata: {
        trip_id: tripId,
        trip_dates: tripDates || '',
        travelers: String(travelerCount),
        customer_name: customerName,
        customer_phone: customerPhone || '',
        payment_type: tripConfig.isDeposit ? 'deposit' : 'full',
      },
      integration_identifier: integrationIdentifier,
      success_url: `${origin}/book/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/book/cancel`,
    });

    return new Response(JSON.stringify({ url: session.url }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err: any) {
    console.error('Stripe Checkout error:', err);
    return new Response(
      JSON.stringify({ error: err.message || 'Failed to create checkout session.' }),
      {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  }
};
