import { ArrowUpRight, Download } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export function Certificate({ title, preview, url, filename }: { title: string; preview: string; url: string; filename: string }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  async function download() {
    setBusy(true); setError("");
    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error("Certificate unavailable");
      const blob = await response.blob();
      const objectUrl = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = objectUrl; anchor.download = filename; anchor.click();
      window.setTimeout(() => URL.revokeObjectURL(objectUrl), 10000);
    } catch { setError("Download unavailable. Please open the certificate to save a copy."); }
    finally { setBusy(false); }
  }
  return <div className="mt-5 border-t border-border pt-5"><a href={url} target="_blank" rel="noopener noreferrer" aria-label={`View ${title} certificate`}><img src={preview} alt={`${title} original certificate awarded to Priya Hisariya`} className="aspect-[1.414] w-full rounded-sm object-contain" width="600" height="424" loading="lazy" /></a><div className="mt-4 flex flex-wrap gap-2"><Button asChild variant="outline" size="sm"><a href={url} target="_blank" rel="noopener noreferrer">View Certificate <ArrowUpRight /></a></Button><Button variant="ghost" size="sm" onClick={download} disabled={busy} aria-label={`Download ${title} certificate`}><Download />{busy ? "Downloading…" : "Download"}</Button></div>{error && <p role="alert" className="mt-3 text-xs text-destructive">{error}</p>}</div>;
}