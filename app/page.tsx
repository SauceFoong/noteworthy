import { createClient } from "@/lib/supabase/server";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { NoteCard } from "@/components/NoteCard";
import type { Note } from "@/lib/types/database";

export default async function HomePage() {
  const supabase = await createClient();

  const { data } = await supabase
    .from("notes")
    .select("*")
    .eq("is_published", true)
    .order("created_at", { ascending: false });
  
  const notes = data as Note[] | null;

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        {/* Hero Section - Editorial Style */}
        <section className="relative py-20 md:py-32 overflow-hidden">
          <div className="muji-container">
            <div className="grid lg:grid-cols-12 gap-8 items-end">
              {/* Left - Main Title */}
              <div className="lg:col-span-7 space-y-8">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-px bg-primary" />
                  <span className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground font-medium">
                    Digital Collection
                  </span>
                </div>
                <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-medium tracking-[-0.04em] leading-[0.85]">
                  Essential<br />
                  <span className="text-primary">Study</span><br />
                  Notes.
                </h1>
              </div>
              
              {/* Right - Description */}
              <div className="lg:col-span-5 lg:pb-4">
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed max-w-sm font-light">
                  A thoughtfully curated collection of study materials designed for focused learning and academic excellence.
                </p>
                <div className="mt-8 flex items-center gap-4">
                  <a 
                    href="#collection" 
                    className="text-[10px] uppercase tracking-[0.25em] text-foreground hover:text-primary transition-colors flex items-center gap-3 group"
                  >
                    <span>Browse Collection</span>
                    <svg 
                      className="w-4 h-4 transform group-hover:translate-y-1 transition-transform" 
                      fill="none" 
                      viewBox="0 0 24 24" 
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Decorative Elements */}
          <div className="absolute top-1/2 right-0 w-px h-32 bg-gradient-to-b from-transparent via-border to-transparent hidden lg:block" />
        </section>

        {/* Collection Grid */}
        <section id="collection" className="pb-32 scroll-mt-8">
          <div className="muji-container">
            {/* Section Header */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-16 pb-6 border-b border-border">
              <div className="space-y-2">
                <span className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground block">
                  Available Now
                </span>
                <h2 className="text-2xl font-medium tracking-tight">
                  Current Collection
                </h2>
              </div>
              <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
                <span className="w-2 h-2 rounded-full bg-primary/60" />
                <span>{notes?.length || 0} {notes?.length === 1 ? 'item' : 'items'} available</span>
              </div>
            </div>

            {notes && notes.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-20">
                {notes.map((note, index) => (
                  <NoteCard key={note.id} note={note} index={index} />
                ))}
              </div>
            ) : (
              <div className="py-32 text-center">
                <div className="inline-flex flex-col items-center gap-6">
                  <div className="w-20 h-px bg-border" />
                  <div className="space-y-3">
                    <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                      No items available
                    </p>
                    <p className="text-sm text-muted-foreground/70 font-light">
                      The collection is currently being curated.
                    </p>
                  </div>
                  <div className="w-20 h-px bg-border" />
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Bottom CTA Section */}
        <section className="py-24 bg-[#f8f7f5]">
          <div className="muji-container text-center">
            <div className="max-w-lg mx-auto space-y-6">
              <span className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                Digital Downloads
              </span>
              <h3 className="text-2xl font-medium tracking-tight">
                Instant access after purchase
              </h3>
              <p className="text-sm text-muted-foreground font-light leading-relaxed">
                All study materials are delivered as high-quality PDF files, ready for immediate download.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
