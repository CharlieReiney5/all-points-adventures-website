# Online Payments Setup Guide

This document outlines the steps required to implement functional online payments on the All Points Adventures website. It compares three major payment providers (Stripe, Square, and PayPal) and details the manual configuration vs. codebase changes needed for each.

## 1. Stripe (Recommended)

Stripe is the industry standard for developer-friendly payment processing, offering customizable UI components (Stripe Elements) or pre-built hosted checkout pages (Stripe Checkout).

### Manual Steps (Outside Codebase)
* **Create an Account**: Sign up at [stripe.com](https://stripe.com/).
* **Verify Business**: Complete business verification to activate the account for live payments.
* **Obtain API Keys**: Navigate to the Developers dashboard to get your `Publishable key` (safe for frontend) and `Secret key` (must remain secure on the backend).
* **Configure Webhooks**: Set up webhook endpoints in the Stripe dashboard to listen for successful payment events.

### Codebase Changes
* **Environment Variables**: Add `STRIPE_SECRET_KEY` and `STRIPE_PUBLISHABLE_KEY` to the deployment platform (e.g., Netlify) and local `.env` file.
* **Backend Endpoint**: Create an Astro API route (or Netlify Function) to create a Stripe `PaymentIntent`. This function will use the secret key to communicate securely with Stripe.
* **Frontend UI**:
  * Option A (Stripe Checkout): Redirect users to a Stripe-hosted checkout page.
  * Option B (Stripe Elements): Install `@stripe/stripe-js`, load the publishable key, and mount the official Stripe Elements UI within `src/pages/book.astro`.
* **Webhook Handler**: Create a backend route to securely receive webhook events from Stripe to fulfill the booking (e.g., send a confirmation email).

---

## 2. Square

Square is an excellent choice if you already use Square for in-person transactions (POS) and want to unify your online and offline sales.

### Manual Steps (Outside Codebase)
* **Create an Account**: Sign up at [squareup.com](https://squareup.com/) and complete merchant verification.
* **Developer Dashboard**: Go to the Square Developer Dashboard to create a new "Application".
* **Obtain API Keys**: Get the `Application ID`, `Location ID`, and `Access Token`. Set them to "Production" mode when ready.

### Codebase Changes
* **Environment Variables**: Add `SQUARE_ACCESS_TOKEN`, `SQUARE_APPLICATION_ID`, and `SQUARE_LOCATION_ID`.
* **Backend Endpoint**: Create a backend route using the Square Node.js SDK to call the Payments API and process the payment token.
* **Frontend UI**: Install the Square Web Payments SDK. Initialize the Square Web Payments SDK in `src/pages/book.astro` to securely collect card details and generate a payment token to send to the backend.

---

## 3. PayPal / Braintree

PayPal is widely recognized by consumers and offers standard PayPal checkout buttons alongside direct credit card processing (often through Braintree).

### Manual Steps (Outside Codebase)
* **Create a Business Account**: Sign up for a PayPal Business account.
* **Developer Dashboard**: Log in to the PayPal Developer Portal.
* **Create an App**: Create a REST API app to generate a `Client ID` and `Secret`.

### Codebase Changes
* **Environment Variables**: Add `PAYPAL_CLIENT_ID` and `PAYPAL_CLIENT_SECRET`.
* **Frontend UI**: Load the PayPal JavaScript SDK (`@paypal/paypal-js`). Add the PayPal Smart Payment Buttons to `src/pages/book.astro`.
* **Backend Endpoint**: Set up server-side routes to create an order and capture the payment using the PayPal Orders API to ensure prices cannot be tampered with on the client side.

## Summary Checklist for Implementation
1. [ ] Choose a provider and create an account.
2. [ ] Retrieve API keys (Public and Secret).
3. [ ] Store keys securely in environment variables.
4. [ ] Build the backend endpoint to handle payment intents/orders securely.
5. [ ] Update `src/pages/book.astro` to integrate the provider's official frontend SDK.
6. [ ] (Optional but recommended) Set up webhooks for robust payment fulfillment.
