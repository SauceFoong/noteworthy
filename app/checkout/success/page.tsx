import { redirect } from "next/navigation";
import Link from "next/link";
import { stripe } from "@/lib/stripe";
import { createClient } from "@/lib/supabase/server";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Check, ArrowLeft } from "lucide-react";
import { AutoDownload } from "./AutoDownload";

interface CheckoutSuccessPageProps {
  searchParams: Promise<{ session_id?: string }>;
}

export default async function CheckoutSuccessPage({
  searchParams,
}: CheckoutSuccessPageProps) {
  const { session_id } = await searchParams;

  if (!session_id) {
    redirect("/");
  }

  // Retrieve the session from Stripe
  let session;
  try {
    session = await stripe.checkout.sessions.retrieve(session_id, {
      expand: ["line_items"],
    });
  } catch {
    redirect("/");
  }

  if (session.payment_status !== "paid") {
    redirect("/");
  }

  const noteId = session.metadata?.noteId;

  if (!noteId) {
    redirect("/");
  }

  // Get the order
  const supabase = await createClient();
  const { data: order } = await supabase
    .from("orders")
    .select("*, notes(*)")
    .eq("stripe_session_id", session_id)
    .single();

  const note = order?.notes as {
    title: string;
    price: number;
  } | null;

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1 flex items-center justify-center py-16 md:py-24">
        <div className="muji-container">
          <div className="max-w-md mx-auto text-center space-y-10">
            {/* Success Icon */}
            <div className="space-y-6">
              <div className="w-16 h-16 mx-auto bg-primary text-primary-foreground flex items-center justify-center">
                <Check className="w-8 h-8" strokeWidth={1.5} />
              </div>
              <div className="space-y-3">
                <span className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground block">
                  Order Confirmed
                </span>
                <h1 className="text-3xl md:text-4xl font-medium tracking-tight">
                  Thank You
                </h1>
                <p className="text-sm text-muted-foreground font-light">
                  Your purchase was successful. Your download is ready.
                </p>
              </div>
            </div>

            {/* Order Details */}
            {note && (
              <div className="bg-white border border-border p-6 space-y-4">
                <div className="flex items-center justify-between border-b border-border pb-4">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                    Order Summary
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">{note.title}</span>
                  <span className="text-sm font-medium">
                    ${Number(note.price).toFixed(2)}
                  </span>
                </div>
              </div>
            )}

            {/* Download Button */}
            {order && <AutoDownload orderId={order.id} />}

            {/* Email Notice */}
            <p className="text-[11px] text-muted-foreground">
              A confirmation has been sent to{" "}
              <span className="text-foreground">{session.customer_email}</span>
            </p>

            {/* Back Link */}
            <Link href="/">
              <Button 
                variant="outline" 
                className="h-11 px-6 uppercase tracking-[0.15em] text-[11px]"
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                Continue Shopping
              </Button>
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
