import { stripe } from "../config/strip.js";
// Adjust this import to however your backend talks to PostgreSQL
import pool from "../config/db.js";

const badRequest = (message) => {
  const err = new Error(message);
  err.status = 400;
  return err;
};

export const payment = async (req, res) => {
  try {
    const { items } = req.body;

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: "Your cart is empty." });
    }

    // Validate shape + merge duplicate ids
    const wanted = new Map(); // id -> quantity
    for (const item of items) {
      const quantity = Number(item.quantity);
      if (item.id === undefined || !Number.isInteger(quantity) || quantity < 1) {
        throw badRequest("Invalid cart item.");
      }
      const key = String(item.id);
      wanted.set(key, (wanted.get(key) || 0) + quantity);
    }

    // Look up the REAL name/price/stock. Never trust the browser for these.
    const { rows: products } = await pool.query(
      "SELECT id, name, price, stock FROM products WHERE id = ANY($1)",
      [[...wanted.keys()]]
    );
    const byId = new Map(products.map((p) => [String(p.id), p]));

    const lineItems = [];
    for (const [id, quantity] of wanted) {
      const product = byId.get(id);
      if (!product) throw badRequest("A product in your cart no longer exists.");
      if (quantity > product.stock) {
        throw badRequest(`Not enough stock for ${product.name}.`);
      }

      const price = Number(product.price);
      if (!Number.isFinite(price) || price <= 0) {
        throw badRequest(`Invalid price for ${product.name}.`);
      }

      lineItems.push({
        price_data: {
          currency: "usd",
          product_data: { name: product.name },
          unit_amount: Math.round(price * 100), // dollars -> cents
        },
        quantity,
      });
    }

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: lineItems,
      success_url: `${process.env.CLIENT_URL}/success`,
      cancel_url: `${process.env.CLIENT_URL}/cancel`,
      ...(req.user?.id ? { client_reference_id: String(req.user.id) } : {}),
    });

    return res.status(200).json({ url: session.url });
  } catch (error) {
    console.error("Stripe payment error:", error);

    if (error.status === 400) {
      return res.status(400).json({ message: error.message });
    }
    return res.status(500).json({ message: "Unable to create payment session." });
  }
};