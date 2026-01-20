import { NextRequest, NextResponse } from "next/server";
import { headers } from "next/headers";
import Stripe from "stripe";
import { stripe } from "@/lib/stripe";
import { createServiceClient } from "@/lib/supabase/server";
import type { OrderInsert } from "@/lib/types/database";

export async function POST(request: NextRequest) {
  const body = await request.text();
  const headersList = await headers();
  const signature = headersList.get("stripe-signature");

  if (!signature) {
    return NextResponse.json(
      { error: "Missing stripe-signature header" },
      { status: 400 }
    );
  }

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch (error) {
    console.error("Webhook signature verification failed:", error);
    return NextResponse.json(
      { error: "Webhook signature verification failed" },
      { status: 400 }
    );
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;

    try {
      const supabase = await createServiceClient();

      // Get customer email
      let customerEmail = session.customer_email;

      if (!customerEmail && session.customer) {
        const customer = await stripe.customers.retrieve(
          session.customer as string
        );
        if (!("deleted" in customer)) {
          customerEmail = customer.email;
        }
      }

      if (!customerEmail) {
        console.error("No customer email found for session:", session.id);
        return NextResponse.json(
          { error: "No customer email found" },
          { status: 400 }
        );
      }

      const noteId = session.metadata?.noteId;

      if (!noteId) {
        console.error("No note ID found in session metadata:", session.id);
        return NextResponse.json(
          { error: "No note ID in metadata" },
          { status: 400 }
        );
      }

      // Check if order already exists (idempotency)
      const { data: existingOrder } = await supabase
        .from("orders")
        .select("id")
        .eq("stripe_session_id", session.id)
        .single();

      if (existingOrder) {
        console.log("Order already exists for session:", session.id);
        return NextResponse.json({ received: true });
      }

      // Create order record
      const orderData: OrderInsert = {
        note_id: noteId,
        customer_email: customerEmail,
        stripe_session_id: session.id,
        stripe_payment_intent: session.payment_intent as string,
        status: "paid",
      };
      const { error: insertError } = await supabase.from("orders").insert(orderData);

      if (insertError) {
        console.error("Failed to create order:", insertError);
        return NextResponse.json(
          { error: "Failed to create order" },
          { status: 500 }
        );
      }

      console.log("Order created successfully for session:", session.id);
    } catch (error) {
      console.error("Error processing webhook:", error);
      return NextResponse.json(
        { error: "Error processing webhook" },
        { status: 500 }
      );
    }
  }

  return NextResponse.json({ received: true });
}

