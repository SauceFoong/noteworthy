"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Download, Check } from "lucide-react";
import { toast } from "sonner";

interface AutoDownloadProps {
  orderId: string;
}

export function AutoDownload({ orderId }: AutoDownloadProps) {
  const [downloadStarted, setDownloadStarted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (orderId && !downloadStarted) {
        startDownload();
      }
    }, 1000);

    return () => clearTimeout(timer);
  }, [orderId, downloadStarted]);

  const startDownload = () => {
    if (orderId) {
      const downloadUrl = `/api/download/${orderId}`;
      const link = document.createElement("a");
      link.href = downloadUrl;
      link.download = "";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setDownloadStarted(true);
      toast.success("Download started!", {
        description: "Your note should be downloading shortly.",
      });
    }
  };

  return (
    <Button 
      size="lg" 
      className="w-full h-14 uppercase tracking-[0.2em] text-xs font-medium" 
      onClick={startDownload} 
      disabled={downloadStarted}
    >
      {downloadStarted ? (
        <>
          <Check className="mr-2 h-4 w-4" />
          Download Started
        </>
      ) : (
        <>
          <Download className="mr-2 h-4 w-4" />
          Download Your Notes
        </>
      )}
    </Button>
  );
}
