export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  public: {
    Tables: {
      notes: {
        Row: {
          id: string;
          title: string;
          description: string;
          price: number;
          preview_image_url: string | null;
          pdf_path: string;
          created_at: string;
          updated_at: string;
          is_published: boolean;
        };
        Insert: {
          id?: string;
          title: string;
          description: string;
          price: number;
          preview_image_url?: string | null;
          pdf_path: string;
          created_at?: string;
          updated_at?: string;
          is_published?: boolean;
        };
        Update: {
          id?: string;
          title?: string;
          description?: string;
          price?: number;
          preview_image_url?: string | null;
          pdf_path?: string;
          created_at?: string;
          updated_at?: string;
          is_published?: boolean;
        };
        Relationships: [];
      };
      orders: {
        Row: {
          id: string;
          note_id: string;
          customer_email: string;
          stripe_session_id: string;
          stripe_payment_intent: string | null;
          status: "pending" | "paid" | "failed";
          created_at: string;
        };
        Insert: {
          id?: string;
          note_id: string;
          customer_email: string;
          stripe_session_id: string;
          stripe_payment_intent?: string | null;
          status?: "pending" | "paid" | "failed";
          created_at?: string;
        };
        Update: {
          id?: string;
          note_id?: string;
          customer_email?: string;
          stripe_session_id?: string;
          stripe_payment_intent?: string | null;
          status?: "pending" | "paid" | "failed";
          created_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "orders_note_id_fkey";
            columns: ["note_id"];
            isOneToOne: false;
            referencedRelation: "notes";
            referencedColumns: ["id"];
          }
        ];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      [_ in never]: never;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};

export type Note = Database["public"]["Tables"]["notes"]["Row"];
export type NoteInsert = Database["public"]["Tables"]["notes"]["Insert"];
export type NoteUpdate = Database["public"]["Tables"]["notes"]["Update"];

export type Order = Database["public"]["Tables"]["orders"]["Row"];
export type OrderInsert = Database["public"]["Tables"]["orders"]["Insert"];
export type OrderUpdate = Database["public"]["Tables"]["orders"]["Update"];
