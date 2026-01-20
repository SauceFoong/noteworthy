import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { DollarSign, FileText, Package, TrendingUp, ArrowRight } from "lucide-react";

type RevenueOrder = {
  note_id: string;
  notes: { price: number } | null;
};

export default async function AdminDashboard() {
  const supabase = await createClient();

  // Fetch stats
  const { count: totalNotes } = await supabase
    .from("notes")
    .select("*", { count: "exact", head: true });

  const { count: publishedNotes } = await supabase
    .from("notes")
    .select("*", { count: "exact", head: true })
    .eq("is_published", true);

  const { count: totalOrders } = await supabase
    .from("orders")
    .select("*", { count: "exact", head: true })
    .eq("status", "paid");

  const { data } = await supabase
    .from("orders")
    .select("note_id, notes(price)")
    .eq("status", "paid");

  const revenueData = data as RevenueOrder[] | null;

  const totalRevenue =
    revenueData?.reduce((acc, order) => {
      const price = order.notes?.price || 0;
      return acc + price;
    }, 0) || 0;

  const stats = [
    {
      title: "Total Notes",
      value: totalNotes || 0,
      description: `${publishedNotes || 0} published`,
      icon: FileText,
    },
    {
      title: "Total Orders",
      value: totalOrders || 0,
      description: "Completed sales",
      icon: Package,
    },
    {
      title: "Revenue",
      value: `$${totalRevenue.toFixed(2)}`,
      description: "Total earnings",
      icon: DollarSign,
    },
    {
      title: "Conversion",
      value: totalNotes ? `${((totalOrders || 0) / totalNotes).toFixed(1)}x` : "0x",
      description: "Orders per note",
      icon: TrendingUp,
    },
  ];

  return (
    <div className="space-y-12">
      {/* Page Header */}
      <div className="space-y-2">
        <div className="flex items-center gap-3">
          <div className="w-8 h-px bg-primary" />
          <span className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground font-medium">
            Overview
          </span>
        </div>
        <h1 className="text-4xl font-medium tracking-tight">Dashboard</h1>
        <p className="text-sm text-muted-foreground font-light">
          Overview of your note selling business
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <div 
            key={stat.title} 
            className="bg-white border border-border/50 p-6 space-y-4"
          >
            <div className="flex items-start justify-between">
              <span className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                {stat.title}
              </span>
              <span className="text-[10px] font-mono text-muted-foreground/50">
                {String(index + 1).padStart(2, '0')}
              </span>
            </div>
            <div className="space-y-1">
              <p className="text-3xl font-medium tracking-tight">{stat.value}</p>
              <p className="text-[11px] text-muted-foreground">{stat.description}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions & Getting Started */}
      <div className="grid gap-8 lg:grid-cols-2">
        {/* Quick Actions */}
        <div className="space-y-6">
          <div className="flex items-center justify-between border-b border-border pb-4">
            <h2 className="text-sm font-medium uppercase tracking-wider">Quick Actions</h2>
          </div>
          <div className="space-y-3">
            <Link
              href="/admin/notes/new"
              className="group flex items-center justify-between p-5 bg-white border border-border/50 hover:border-primary/30 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-[#f5f3f0] flex items-center justify-center">
                  <FileText className="w-4 h-4 text-foreground" />
                </div>
                <div>
                  <p className="text-sm font-medium">Create New Note</p>
                  <p className="text-[11px] text-muted-foreground">
                    Add a new note listing to sell
                  </p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
            </Link>
            <Link
              href="/admin/orders"
              className="group flex items-center justify-between p-5 bg-white border border-border/50 hover:border-primary/30 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-[#f5f3f0] flex items-center justify-center">
                  <Package className="w-4 h-4 text-foreground" />
                </div>
                <div>
                  <p className="text-sm font-medium">View Orders</p>
                  <p className="text-[11px] text-muted-foreground">
                    See all customer purchases
                  </p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
            </Link>
          </div>
        </div>

        {/* Getting Started */}
        <div className="space-y-6">
          <div className="flex items-center justify-between border-b border-border pb-4">
            <h2 className="text-sm font-medium uppercase tracking-wider">Getting Started</h2>
          </div>
          <div className="bg-white border border-border/50 p-6 space-y-6">
            {[
              "Create your first note listing with a PDF and preview image",
              "Set up your Stripe account and add the API keys",
              "Publish your notes and share your store link",
            ].map((step, index) => (
              <div key={index} className="flex gap-4">
                <div className="w-6 h-6 bg-primary text-primary-foreground flex items-center justify-center text-[10px] font-medium shrink-0">
                  {index + 1}
                </div>
                <p className="text-sm font-light leading-relaxed">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
