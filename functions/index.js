require('dotenv').config();
const { onRequest } = require("firebase-functions/v2/https");
const express = require("express");
const cors = require("cors");
const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY);

console.log('Stripe Secret Key:', process.env.STRIPE_SECRET_KEY ? 'Set' : 'Missing');

const app = express();
app.use(cors({ origin: true }));
app.use(express.json());

app.get("/", (req, res) => res.status(200).send("Hello world!"));

app.post("/payments/create", async (req, res) => {
  try {
    const total = req.body.total;
    console.log('Payment request received for amount:', total);

    if (!total || isNaN(total)) {
      throw new Error('Invalid amount');
    }

    const paymentIntent = await stripe.paymentIntents.create({
      amount: parseInt(total),
      currency: "usd",
      description: "Amazon Clone Purchase"
    });

    console.log('Created PaymentIntent:', paymentIntent.id);
    res.status(201).send({
      clientSecret: paymentIntent.client_secret,
      paymentId: paymentIntent.id
    });
  } catch (err) {
    console.error('Stripe error:', {
      message: err.message,
      type: err.type,
      code: err.code
    });
    res.status(500).send({ 
      error: err.message,
      type: err.type || 'api_error' 
    });
  }
});

exports.api = onRequest({ region: 'us-central1' }, app);