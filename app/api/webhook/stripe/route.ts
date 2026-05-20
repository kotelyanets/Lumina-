import { NextResponse } from "next/server";
import Stripe from "stripe";
import { prisma } from "@/lib/prisma";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "sk_test_placeholder", {
  apiVersion: "2026-04-22.dahlia",
});

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET || "";

export async function POST(req: Request) {
  try {
    const body = await req.text();
    const signature = req.headers.get("stripe-signature");

    if (!signature) {
      return NextResponse.json({ error: "No signature found" }, { status: 400 });
    }

    let event: Stripe.Event;

    try {
      event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
    } catch (err: any) {
      console.error(`Webhook signature verification failed: ${err.message}`);
      return NextResponse.json({ error: `Webhook Error: ${err.message}` }, { status: 400 });
    }

    if (event.type === "checkout.session.completed") {
      const session = event.data.object as Stripe.Checkout.Session;

      // Fetch line items from Stripe to get the products bought
      const lineItems = await stripe.checkout.sessions.listLineItems(session.id);

      const customerEmail = session.customer_details?.email || "";
      const customerName = session.customer_details?.name || "";
      const shippingAddress = (session as any).shipping_details?.address || {};
      const totalAmount = session.amount_total || 0;
      const currency = session.currency || "usd";

      // Use a Prisma transaction to ensure both order and items are created
      await prisma.$transaction(async (tx: any) => {
        const order = await tx.order.create({
          data: {
            stripeSessionId: session.id,
            customerEmail,
            customerName,
            shippingAddress: shippingAddress as any,
            totalAmount,
            currency,
            fulfillmentStatus: "PENDING",
          },
        });

        // Insert order items
        if (lineItems.data.length > 0) {
          await tx.orderItem.createMany({
            data: lineItems.data.map((item) => ({
              orderId: order.id,
              name: item.description || "Unknown Product",
              price: item.price?.unit_amount || 0,
              quantity: item.quantity || 1,
            })),
          });
        }
      });

      console.log(`Order created for session: ${session.id}`);
    }

    return NextResponse.json({ received: true });
  } catch (err: any) {
    console.error("Webhook processing error:", err);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
