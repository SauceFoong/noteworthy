import { notFound } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft } from "lucide-react";
import { BuyButton } from "./BuyButton";
import type { Note } from "@/lib/types/database";

interface NoteDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function NoteDetailPage({ params }: NoteDetailPageProps) {
  const { id } = await params;
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("notes")
    .select("*")
    .eq("id", id)
    .eq("is_published", true)
    .single();
  
  const note = data as Note | null;

  if (error || !note) {
    notFound();
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1 py-12 md:py-24">
        <div className="muji-container">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-muted-foreground hover:text-foreground transition-colors mb-12"
          >
            <ArrowLeft className="w-3 h-3" />
            Back to Collection
          </Link>

          <div className="grid lg:grid-cols-12 gap-16">
            {/* Left Column - Large Image */}
            <div className="lg:col-span-7">
              <div className="aspect-[3/4] bg-secondary overflow-hidden">
                {note.preview_image_url ? (
                  <img
                    src={note.preview_image_url}
                    alt={note.title}
                    className="object-cover w-full h-full grayscale-[0.1]"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center italic text-muted-foreground/20 uppercase tracking-widest">
                    No Preview Available
                  </div>
                )}
              </div>
            </div>

            {/* Right Column - Info */}
            <div className="lg:col-span-5 space-y-12">
              <div className="space-y-4">
                <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground font-medium">
                  Note Specification
                </p>
                <h1 className="text-4xl md:text-5xl font-medium tracking-tighter uppercase leading-none">
                  {note.title}
                </h1>
                <p className="text-2xl font-light tracking-tight">
                  ${Number(note.price).toFixed(2)}
                </p>
              </div>

              <Separator className="bg-border/50" />

              <div className="space-y-6">
                <div className="space-y-2">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                    Description
                  </p>
                  <p className="text-sm leading-relaxed text-foreground/80 font-light">
                    {note.description}
                  </p>
                </div>

                <div className="space-y-2">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                    Format
                  </p>
                  <p className="text-sm font-light uppercase tracking-widest">
                    Digital PDF Download
                  </p>
                </div>
              </div>

              <div className="pt-8">
                <BuyButton noteId={note.id} noteTitle={note.title} />
              </div>

              <div className="pt-12 space-y-4">
                <p className="text-[9px] uppercase tracking-[0.2em] text-muted-foreground leading-loose max-w-xs">
                  A link to download your digital content will be provided immediately after purchase confirmation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
