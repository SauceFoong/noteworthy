import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FileText, Plus } from "lucide-react";
import type { Note } from "@/lib/types/database";

export default async function NotesPage() {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("notes")
    .select("*")
    .order("created_at", { ascending: false });

  const notes = data as Note[] | null;

  if (error) {
    console.error("Error fetching notes:", error);
  }

  return (
    <div className="space-y-10">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <div className="w-8 h-px bg-primary" />
            <span className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground font-medium">
              Catalog
            </span>
          </div>
          <h1 className="text-4xl font-medium tracking-tight">Notes</h1>
          <p className="text-sm text-muted-foreground font-light">
            Manage your note listings
          </p>
        </div>
        <Link href="/admin/notes/new">
          <Button className="h-11 px-6 uppercase tracking-[0.15em] text-[11px]">
            <Plus className="mr-2 h-4 w-4" />
            Add Note
          </Button>
        </Link>
      </div>

      {/* Notes List */}
      <div className="bg-white border border-border/50">
        {/* Table Header */}
        <div className="grid grid-cols-12 gap-4 px-6 py-4 border-b border-border/50 text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-medium">
          <div className="col-span-5">Title</div>
          <div className="col-span-2">Price</div>
          <div className="col-span-2">Status</div>
          <div className="col-span-2">Created</div>
          <div className="col-span-1 text-right">Action</div>
        </div>

        {notes && notes.length > 0 ? (
          <div className="divide-y divide-border/50">
            {notes.map((note, index) => (
              <div 
                key={note.id} 
                className="grid grid-cols-12 gap-4 px-6 py-5 items-center hover:bg-[#faf9f7] transition-colors"
              >
                {/* Title */}
                <div className="col-span-5 flex items-center gap-4">
                  <span className="text-[10px] font-mono text-muted-foreground/50 w-5">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div className="w-10 h-10 bg-[#f5f3f0] flex items-center justify-center shrink-0">
                    <FileText className="w-4 h-4 text-muted-foreground" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-medium text-sm truncate">{note.title}</p>
                    <p className="text-[11px] text-muted-foreground truncate max-w-xs">
                      {note.description}
                    </p>
                  </div>
                </div>

                {/* Price */}
                <div className="col-span-2">
                  <span className="text-sm font-medium">
                    ${Number(note.price).toFixed(2)}
                  </span>
                </div>

                {/* Status */}
                <div className="col-span-2">
                  <Badge
                    variant={note.is_published ? "default" : "secondary"}
                    className="rounded-none uppercase tracking-widest text-[9px] font-medium"
                  >
                    {note.is_published ? "Published" : "Draft"}
                  </Badge>
                </div>

                {/* Created */}
                <div className="col-span-2">
                  <span className="text-[11px] text-muted-foreground">
                    {new Date(note.created_at).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric'
                    })}
                  </span>
                </div>

                {/* Action */}
                <div className="col-span-1 text-right">
                  <Link href={`/admin/notes/${note.id}`}>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="text-[10px] uppercase tracking-widest h-8 px-3"
                    >
                      Edit
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-20 text-center">
            <div className="inline-flex flex-col items-center gap-6">
              <div className="w-16 h-16 bg-[#f5f3f0] flex items-center justify-center">
                <FileText className="w-6 h-6 text-muted-foreground" />
              </div>
              <div className="space-y-2">
                <h3 className="font-medium">No notes yet</h3>
                <p className="text-sm text-muted-foreground font-light">
                  Create your first note to start selling
                </p>
              </div>
              <Link href="/admin/notes/new">
                <Button className="uppercase tracking-[0.15em] text-[11px]">
                  <Plus className="mr-2 h-4 w-4" />
                  Create Note
                </Button>
              </Link>
            </div>
          </div>
        )}
      </div>

      {/* Footer Info */}
      {notes && notes.length > 0 && (
        <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
          <span className="w-2 h-2 rounded-full bg-primary/60" />
          <span>{notes.length} {notes.length === 1 ? 'note' : 'notes'} in catalog</span>
        </div>
      )}
    </div>
  );
}
