import Link from "next/link";
import type { Note } from "@/lib/types/database";

interface NoteCardProps {
  note: Note;
  index?: number;
}

export function NoteCard({ note, index = 0 }: NoteCardProps) {
  return (
    <Link href={`/notes/${note.id}`} className="group block">
      <article className="space-y-6">
        {/* Image Container */}
        <div className="relative aspect-[4/5] bg-[#f5f3f0] overflow-hidden">
          {/* Index Number */}
          <span className="absolute top-4 left-4 text-[10px] font-mono text-foreground/40 z-10">
            {String(index + 1).padStart(2, '0')}
          </span>
          
          {note.preview_image_url ? (
            <>
              <img
                src={note.preview_image_url}
                alt={note.title}
                className="object-cover w-full h-full transition-all duration-700 ease-out group-hover:scale-[1.02]"
              />
              {/* Subtle overlay on hover */}
              <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/5 transition-all duration-500" />
            </>
          ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <div className="w-16 h-px bg-border mb-4" />
              <span className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground/60">
                Preview
              </span>
              <div className="w-16 h-px bg-border mt-4" />
            </div>
          )}

          {/* Bottom accent line on hover */}
          <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
        </div>

        {/* Content */}
        <div className="space-y-3">
          {/* Category Tag */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-px bg-primary/40" />
            <span className="text-[9px] uppercase tracking-[0.25em] text-muted-foreground font-medium">
              Study Notes
            </span>
          </div>

          {/* Title */}
          <h3 className="text-base font-medium leading-snug tracking-tight group-hover:text-primary transition-colors duration-300">
            {note.title}
          </h3>

          {/* Description - truncated */}
          <p className="text-[13px] text-muted-foreground leading-relaxed line-clamp-2 font-light">
            {note.description}
          </p>

          {/* Price & CTA */}
          <div className="flex items-center justify-between pt-3 border-t border-border/50">
            <span className="text-lg font-medium tracking-tight">
              ${Number(note.price).toFixed(2)}
            </span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center gap-2">
              View Details
              <svg 
                className="w-3 h-3 transform group-hover:translate-x-1 transition-transform duration-300" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}
