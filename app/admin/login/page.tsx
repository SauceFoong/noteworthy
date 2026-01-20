"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    const supabase = createClient();

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      toast.error("Login failed", {
        description: error.message,
      });
      setIsLoading(false);
      return;
    }

    toast.success("Welcome back!");
    router.push("/admin");
    router.refresh();
  };

  return (
    <div className="flex items-center justify-center py-16 md:py-24">
      <div className="w-full max-w-sm space-y-10">
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="flex items-center justify-center gap-3">
            <div className="w-12 h-px bg-border" />
            <span className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
              Admin Portal
            </span>
            <div className="w-12 h-px bg-border" />
          </div>
          <h1 className="text-3xl font-medium tracking-tight">Sign In</h1>
          <p className="text-sm text-muted-foreground font-light">
            Enter your credentials to access the dashboard
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-4">
            <div className="space-y-2">
              <Label 
                htmlFor="email" 
                className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground"
              >
                Email Address
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="admin@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={isLoading}
                className="h-12 rounded-none border-border bg-white placeholder:text-muted-foreground/50"
              />
            </div>
            <div className="space-y-2">
              <Label 
                htmlFor="password"
                className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground"
              >
                Password
              </Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                disabled={isLoading}
                className="h-12 rounded-none border-border bg-white placeholder:text-muted-foreground/50"
              />
            </div>
          </div>
          <Button 
            type="submit" 
            className="w-full h-12 uppercase tracking-[0.2em] text-xs font-medium" 
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Signing in
              </>
            ) : (
              "Sign In"
            )}
          </Button>
        </form>

        {/* Footer */}
        <div className="text-center">
          <Link 
            href="/"
            className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground hover:text-foreground transition-colors"
          >
            ← Back to Store
          </Link>
        </div>
      </div>
    </div>
  );
}
