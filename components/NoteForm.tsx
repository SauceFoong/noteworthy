"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { FileText, ImageIcon, Loader2, Trash2, Upload, Check } from "lucide-react";
import type { Note } from "@/lib/types/database";

interface NoteFormProps {
  note?: Note;
}

export function NoteForm({ note }: NoteFormProps) {
  const router = useRouter();
  const isEditing = !!note;

  const [title, setTitle] = useState(note?.title || "");
  const [description, setDescription] = useState(note?.description || "");
  const [price, setPrice] = useState(note?.price?.toString() || "");
  const [isPublished, setIsPublished] = useState(note?.is_published || false);
  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [previewFile, setPreviewFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const supabase = createClient();

      let pdfPath = note?.pdf_path || "";
      let previewImageUrl = note?.preview_image_url || "";

      // Upload PDF if new file selected
      if (pdfFile) {
        const pdfFileName = `${Date.now()}-${pdfFile.name}`;
        const { error: uploadError } = await supabase.storage
          .from("note-pdfs")
          .upload(pdfFileName, pdfFile);

        if (uploadError) {
          throw new Error(`Failed to upload PDF: ${uploadError.message}`);
        }
        pdfPath = pdfFileName;
      }

      // Upload preview image if new file selected
      if (previewFile) {
        const previewFileName = `${Date.now()}-${previewFile.name}`;
        const { error: uploadError } = await supabase.storage
          .from("note-previews")
          .upload(previewFileName, previewFile);

        if (uploadError) {
          throw new Error(`Failed to upload preview: ${uploadError.message}`);
        }

        const {
          data: { publicUrl },
        } = supabase.storage.from("note-previews").getPublicUrl(previewFileName);
        previewImageUrl = publicUrl;
      }

      // Validate required fields
      if (!pdfPath) {
        throw new Error("Please upload a PDF file");
      }

      const noteData = {
        title,
        description,
        price: parseFloat(price),
        pdf_path: pdfPath,
        preview_image_url: previewImageUrl || null,
        is_published: isPublished,
      };

      if (isEditing) {
        const { error } = await supabase
          .from("notes")
          .update(noteData)
          .eq("id", note.id);

        if (error) throw error;
        toast.success("Note updated successfully");
      } else {
        const { error } = await supabase.from("notes").insert(noteData);

        if (error) throw error;
        toast.success("Note created successfully");
      }

      router.push("/admin/notes");
      router.refresh();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Something went wrong"
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!note) return;

    if (!confirm("Are you sure you want to delete this note?")) return;

    setIsDeleting(true);

    try {
      const supabase = createClient();

      // Delete PDF from storage
      if (note.pdf_path) {
        await supabase.storage.from("note-pdfs").remove([note.pdf_path]);
      }

      // Delete preview image from storage
      if (note.preview_image_url) {
        const previewPath = note.preview_image_url.split("/").pop();
        if (previewPath) {
          await supabase.storage.from("note-previews").remove([previewPath]);
        }
      }

      // Delete note from database
      const { error } = await supabase.from("notes").delete().eq("id", note.id);

      if (error) throw error;

      toast.success("Note deleted successfully");
      router.push("/admin/notes");
      router.refresh();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to delete note"
      );
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-10">
      <div className="grid gap-10 lg:grid-cols-2">
        {/* Left Column - Details */}
        <div className="space-y-8">
          <div className="space-y-1 pb-4 border-b border-border">
            <h2 className="text-sm font-medium uppercase tracking-wider">Note Details</h2>
            <p className="text-[11px] text-muted-foreground">
              Basic information about your note
            </p>
          </div>

          <div className="space-y-6">
            <div className="space-y-2">
              <Label 
                htmlFor="title"
                className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground"
              >
                Title
              </Label>
              <Input
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Advanced Calculus Notes"
                required
                className="h-12 rounded-none border-border bg-white"
              />
            </div>

            <div className="space-y-2">
              <Label 
                htmlFor="description"
                className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground"
              >
                Description
              </Label>
              <Textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe what's included in this note..."
                rows={6}
                required
                className="rounded-none border-border bg-white resize-none"
              />
            </div>

            <div className="space-y-2">
              <Label 
                htmlFor="price"
                className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground"
              >
                Price ($)
              </Label>
              <Input
                id="price"
                type="number"
                min="0"
                step="0.01"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="9.99"
                required
                className="h-12 rounded-none border-border bg-white"
              />
            </div>

            <div className="flex items-center gap-3 p-4 bg-white border border-border">
              <button
                type="button"
                onClick={() => setIsPublished(!isPublished)}
                className={`w-5 h-5 border flex items-center justify-center transition-colors ${
                  isPublished 
                    ? 'bg-primary border-primary text-primary-foreground' 
                    : 'border-border bg-white'
                }`}
              >
                {isPublished && <Check className="w-3 h-3" />}
              </button>
              <Label 
                htmlFor="published" 
                className="cursor-pointer text-sm"
                onClick={() => setIsPublished(!isPublished)}
              >
                Publish immediately
              </Label>
            </div>
          </div>
        </div>

        {/* Right Column - Files */}
        <div className="space-y-8">
          {/* PDF Upload */}
          <div className="space-y-6">
            <div className="space-y-1 pb-4 border-b border-border">
              <h2 className="text-sm font-medium uppercase tracking-wider">PDF File</h2>
              <p className="text-[11px] text-muted-foreground">
                The note file that customers will download
              </p>
            </div>

            {note?.pdf_path && !pdfFile && (
              <div className="flex items-center gap-4 p-4 bg-white border border-border">
                <div className="w-10 h-10 bg-[#f5f3f0] flex items-center justify-center">
                  <FileText className="w-4 h-4 text-muted-foreground" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{note.pdf_path}</p>
                  <p className="text-[11px] text-muted-foreground">
                    Current file
                  </p>
                </div>
              </div>
            )}

            <div className="relative">
              <input
                type="file"
                id="pdf"
                accept=".pdf"
                onChange={(e) => setPdfFile(e.target.files?.[0] || null)}
                className="sr-only"
              />
              <label
                htmlFor="pdf"
                className="flex flex-col items-center gap-3 p-8 border border-dashed border-border bg-white cursor-pointer hover:bg-[#faf9f7] transition-colors"
              >
                <Upload className="w-6 h-6 text-muted-foreground" />
                <span className="text-[11px] uppercase tracking-widest text-muted-foreground">
                  {pdfFile
                    ? pdfFile.name
                    : isEditing
                    ? "Upload new PDF to replace"
                    : "Click to upload PDF"}
                </span>
              </label>
            </div>
          </div>

          {/* Preview Image Upload */}
          <div className="space-y-6">
            <div className="space-y-1 pb-4 border-b border-border">
              <h2 className="text-sm font-medium uppercase tracking-wider">Preview Image</h2>
              <p className="text-[11px] text-muted-foreground">
                Optional cover image for your note
              </p>
            </div>

            {note?.preview_image_url && !previewFile && (
              <div className="aspect-[4/3] bg-[#f5f3f0] overflow-hidden border border-border">
                <img
                  src={note.preview_image_url}
                  alt="Preview"
                  className="object-cover w-full h-full"
                />
              </div>
            )}

            <div className="relative">
              <input
                type="file"
                id="preview"
                accept="image/*"
                onChange={(e) => setPreviewFile(e.target.files?.[0] || null)}
                className="sr-only"
              />
              <label
                htmlFor="preview"
                className="flex flex-col items-center gap-3 p-8 border border-dashed border-border bg-white cursor-pointer hover:bg-[#faf9f7] transition-colors"
              >
                <ImageIcon className="w-6 h-6 text-muted-foreground" />
                <span className="text-[11px] uppercase tracking-widest text-muted-foreground">
                  {previewFile
                    ? previewFile.name
                    : isEditing
                    ? "Upload new image to replace"
                    : "Click to upload image"}
                </span>
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-between pt-8 border-t border-border">
        <div>
          {isEditing && (
            <Button
              type="button"
              variant="ghost"
              onClick={handleDelete}
              disabled={isDeleting}
              className="text-primary hover:text-primary hover:bg-primary/10 uppercase tracking-[0.15em] text-[11px]"
            >
              {isDeleting ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Trash2 className="mr-2 h-4 w-4" />
              )}
              Delete Note
            </Button>
          )}
        </div>
        <div className="flex gap-4">
          <Button
            type="button"
            variant="outline"
            onClick={() => router.back()}
            disabled={isLoading}
            className="h-11 px-6 uppercase tracking-[0.15em] text-[11px]"
          >
            Cancel
          </Button>
          <Button 
            type="submit" 
            disabled={isLoading}
            className="h-11 px-8 uppercase tracking-[0.15em] text-[11px]"
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                {isEditing ? "Updating" : "Creating"}
              </>
            ) : isEditing ? (
              "Update Note"
            ) : (
              "Create Note"
            )}
          </Button>
        </div>
      </div>
    </form>
  );
}
