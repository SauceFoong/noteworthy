import { createClient } from "@/lib/supabase/server";
import { Badge } from "@/components/ui/badge";
import { Package } from "lucide-react";
import type { Order } from "@/lib/types/database";

type OrderWithNote = Order & {
  notes: { title: string; price: number } | null;
};

export default async function OrdersPage() {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("orders")
    .select("*, notes(title, price)")
    .order("created_at", { ascending: false });

  const orders = data as OrderWithNote[] | null;

  if (error) {
    console.error("Error fetching orders:", error);
  }

  const getStatusVariant = (status: string) => {
    switch (status) {
      case "paid":
        return "default";
      case "pending":
        return "secondary";
      case "failed":
        return "destructive";
      default:
        return "secondary";
    }
  };

  return (
    <div className="space-y-10">
      {/* Page Header */}
      <div className="space-y-2">
        <div className="flex items-center gap-3">
          <div className="w-8 h-px bg-primary" />
          <span className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground font-medium">
            Transactions
          </span>
        </div>
        <h1 className="text-4xl font-medium tracking-tight">Orders</h1>
        <p className="text-sm text-muted-foreground font-light">
          View all customer purchases
        </p>
      </div>

      {/* Orders List */}
      <div className="bg-white border border-border/50">
        {/* Table Header */}
        <div className="grid grid-cols-12 gap-4 px-6 py-4 border-b border-border/50 text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-medium">
          <div className="col-span-2">Order ID</div>
          <div className="col-span-3">Note</div>
          <div className="col-span-3">Customer</div>
          <div className="col-span-1">Amount</div>
          <div className="col-span-1">Status</div>
          <div className="col-span-2 text-right">Date</div>
        </div>

        {orders && orders.length > 0 ? (
          <div className="divide-y divide-border/50">
            {orders.map((order) => (
              <div 
                key={order.id} 
                className="grid grid-cols-12 gap-4 px-6 py-5 items-center hover:bg-[#faf9f7] transition-colors"
              >
                {/* Order ID */}
                <div className="col-span-2">
                  <span className="text-[11px] font-mono text-muted-foreground">
                    {order.id.slice(0, 8)}...
                  </span>
                </div>

                {/* Note */}
                <div className="col-span-3">
                  <span className="text-sm font-medium truncate block">
                    {order.notes?.title || "N/A"}
                  </span>
                </div>

                {/* Customer */}
                <div className="col-span-3">
                  <span className="text-sm text-muted-foreground truncate block">
                    {order.customer_email}
                  </span>
                </div>

                {/* Amount */}
                <div className="col-span-1">
                  <span className="text-sm font-medium">
                    ${Number(order.notes?.price || 0).toFixed(2)}
                  </span>
                </div>

                {/* Status */}
                <div className="col-span-1">
                  <Badge
                    variant={getStatusVariant(order.status)}
                    className="rounded-none uppercase tracking-widest text-[9px] font-medium"
                  >
                    {order.status}
                  </Badge>
                </div>

                {/* Date */}
                <div className="col-span-2 text-right">
                  <span className="text-[11px] text-muted-foreground">
                    {new Date(order.created_at).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric'
                    })}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-20 text-center">
            <div className="inline-flex flex-col items-center gap-6">
              <div className="w-16 h-16 bg-[#f5f3f0] flex items-center justify-center">
                <Package className="w-6 h-6 text-muted-foreground" />
              </div>
              <div className="space-y-2">
                <h3 className="font-medium">No orders yet</h3>
                <p className="text-sm text-muted-foreground font-light">
                  Orders will appear here when customers make purchases
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer Info */}
      {orders && orders.length > 0 && (
        <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
          <span className="w-2 h-2 rounded-full bg-primary/60" />
          <span>{orders.length} {orders.length === 1 ? 'order' : 'orders'} total</span>
        </div>
      )}
    </div>
  );
}
