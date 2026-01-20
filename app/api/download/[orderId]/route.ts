import { NextRequest, NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase/server";
import type { Order, Note } from "@/lib/types/database";

type OrderWithNote = Order & {
  notes: Note | null;
};

interface RouteParams {
  params: Promise<{ orderId: string }>;
}

export async function GET(request: NextRequest, { params }: RouteParams) {
  try {
    const { orderId } = await params;

    if (!orderId) {
      return NextResponse.json(
        { error: "Order ID is required" },
        { status: 400 }
      );
    }

    const supabase = await createServiceClient();

    // Fetch the order and verify it's paid
    const { data, error: orderError } = await supabase
      .from("orders")
      .select("*, notes(*)")
      .eq("id", orderId)
      .eq("status", "paid")
      .single();
    
    const order = data as OrderWithNote | null;

    if (orderError || !order) {
      return NextResponse.json(
        { error: "Order not found or not paid" },
        { status: 404 }
      );
    }

    const note = order.notes;

    if (!note?.pdf_path) {
      return NextResponse.json(
        { error: "PDF file not found" },
        { status: 404 }
      );
    }

    // Generate signed URL for the PDF (expires in 5 minutes)
    const { data: signedUrlData, error: signedUrlError } = await supabase
      .storage
      .from("note-pdfs")
      .createSignedUrl(note.pdf_path, 300); // 5 minutes

    if (signedUrlError || !signedUrlData?.signedUrl) {
      console.error("Failed to generate signed URL:", signedUrlError);
      return NextResponse.json(
        { error: "Failed to generate download link" },
        { status: 500 }
      );
    }

    // Redirect to the signed URL
    return NextResponse.redirect(signedUrlData.signedUrl);
  } catch (error) {
    console.error("Download error:", error);
    return NextResponse.json(
      { error: "Failed to process download" },
      { status: 500 }
    );
  }
}

