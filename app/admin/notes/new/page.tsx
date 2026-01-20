import Link from "next/link";
import { NoteForm } from "@/components/NoteForm";
import { ArrowLeft } from "lucide-react";

export default function NewNotePage() {
  return (
    <div className="space-y-10">
      {/* Page Header */}
      <div className="space-y-4">
        <Link
          href="/admin/notes"
          className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="w-3 h-3" />
          Back to Notes
        </Link>
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <div className="w-8 h-px bg-primary" />
            <span className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground font-medium">
              New Listing
            </span>
          </div>
          <h1 className="text-4xl font-medium tracking-tight">Create Note</h1>
          <p className="text-sm text-muted-foreground font-light">
            Add a new note to your catalog
          </p>
        </div>
      </div>
      <NoteForm />
    </div>
  );
}
