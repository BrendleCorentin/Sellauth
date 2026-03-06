import { asyncHandler } from "../middleware/asyncHandler.js";
import { prisma } from "../lib/prisma.js";
import { stripe } from "../lib/stripe.js";
import { createLicenseForOrder } from "../services/license.service.js";

export const createCheckoutSession = asyncHandler(async (req, res) => {
  const { productId } = req.body;

  const product = await prisma.product.findUnique({ where: { id: productId } });
  if (!product || !product.isActive) {
    throw { status: 404, message: "Produit introuvable" };
  }

  const order = await prisma.order.create({
    data: {
      userId: req.user.id,
      productId: product.id,
      amountCents: product.priceCents,
      currency: product.currency
    }
  });

  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    customer_email: req.user.email,
    line_items: [
      {
        price_data: {
          currency: product.currency,
          product_data: {
            name: product.name,
            description: product.description
          },
          unit_amount: product.priceCents
        },
        quantity: 1
      }
    ],
    metadata: {
      orderId: order.id,
      userId: req.user.id,
      productId: product.id
    },
    success_url: `${process.env.APP_URL}/dashboard/orders?success=1`,
    cancel_url: `${process.env.APP_URL}/products/${product.slug}?cancel=1`
  });

  await prisma.order.update({
    where: { id: order.id },
    data: { stripeCheckoutId: session.id }
  });

  res.json({ url: session.url });
});

export async function handleWebhook(req, res, next) {
  try {
    const signature = req.headers["stripe-signature"];
    const event = stripe.webhooks.constructEvent(
      req.body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET
    );

    if (event.type === "checkout.session.completed") {
      const session = event.data.object;
      const orderId = session.metadata?.orderId;

      if (orderId) {
        const order = await prisma.order.findUnique({ where: { id: orderId } });

        if (order && order.status !== "PAID") {
          await prisma.order.update({
            where: { id: order.id },
            data: {
              status: "PAID",
              stripePaymentIntent: session.payment_intent?.toString() || null
            }
          });

          await createLicenseForOrder({
            userId: order.userId,
            productId: order.productId
          });
        }
      }
    }

    res.json({ received: true });
  } catch (error) {
    next(error);
  }
}
