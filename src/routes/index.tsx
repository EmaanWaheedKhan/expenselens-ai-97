import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { Upload, FileImage, X, Sparkles, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Upload Receipt — ExpenseLens" },
      { name: "description", content: "Upload or drop a receipt photo and let AI extract the details for you." },
      { property: "og:title", content: "Upload Receipt — ExpenseLens" },
      { property: "og:description", content: "Upload or drop a receipt photo and let AI extract the details for you." },
    ],
  }),
  component: UploadPage,
});

function UploadPage() {
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const [processing, setProcessing] = useState(false);

  const handleFile = (f: File | null) => {
    if (!f) return;
    setFile(f);
    if (f.type.startsWith("image/")) {
      const url = URL.createObjectURL(f);
      setPreview(url);
    } else {
      setPreview(null);
    }
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    handleFile(e.dataTransfer.files?.[0] ?? null);
  };

  const reset = () => {
    setFile(null);
    if (preview) URL.revokeObjectURL(preview);
    setPreview(null);
  };

  const process = async () => {
  if (!file) return;

  setProcessing(true);

  const formData = new FormData();
  formData.append("file", file);

  try {
    const response = await fetch("http://127.0.0.1:8000/upload/", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();

    console.log(data);

    navigate({ to: "/result" });

  } catch (error) {
    console.error("Upload failed:", error);
    alert("Failed to upload receipt");
  } finally {
    setProcessing(false);
  }
};

  return (
    <section className="mx-auto max-w-4xl px-4 sm:px-6 py-10 sm:py-16">
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground mb-4">
          <Sparkles className="h-3.5 w-3.5" /> AI-powered OCR
        </div>
        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-foreground">
          Snap a receipt. <span className="bg-clip-text text-transparent" style={{ backgroundImage: "var(--gradient-primary)" }}>We do the rest.</span>
        </h1>
        <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
          Drop a photo or PDF of any receipt — ExpenseLens reads, parses and categorizes it instantly.
        </p>
      </div>

      <div
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={onDrop}
        className={cn(
          "relative rounded-3xl border-2 border-dashed bg-card p-8 sm:p-14 text-center transition-all",
          dragOver ? "border-primary bg-accent/60 scale-[1.01]" : "border-border",
        )}
        style={{ boxShadow: "var(--shadow-card)" }}
      >
        {!file ? (
          <div className="flex flex-col items-center gap-5">
            <div className="h-20 w-20 rounded-2xl flex items-center justify-center text-primary-foreground" style={{ background: "var(--gradient-primary)", boxShadow: "var(--shadow-elegant)" }}>
              <Upload className="h-9 w-9" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-foreground">Drag & drop your receipt</h2>
              <p className="text-sm text-muted-foreground mt-1">PNG, JPG or PDF — up to 10MB</p>
            </div>
            <Button size="lg" onClick={() => inputRef.current?.click()} className="rounded-full px-6">
              <Upload className="h-4 w-4" /> Choose file
            </Button>
            <input
              ref={inputRef}
              type="file"
              accept="image/*,.pdf"
              className="hidden"
              onChange={(e) => handleFile(e.target.files?.[0] ?? null)}
            />
          </div>
        ) : (
          <div className="flex flex-col items-center gap-5">
            <div className="relative">
              {preview ? (
                <img src={preview} alt="Receipt preview" className="max-h-72 rounded-xl border border-border" />
              ) : (
                <div className="flex items-center gap-3 rounded-xl border border-border bg-secondary px-5 py-4">
                  <FileImage className="h-6 w-6 text-primary" />
                  <span className="text-sm font-medium">{file.name}</span>
                </div>
              )}
              <button
                onClick={reset}
                className="absolute -top-2 -right-2 h-7 w-7 rounded-full bg-foreground text-background flex items-center justify-center shadow-md hover:scale-110 transition"
                aria-label="Remove file"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="text-sm text-muted-foreground truncate max-w-full">{file.name} · {(file.size / 1024).toFixed(0)} KB</p>
          </div>
        )}
      </div>

      <div className="mt-8 flex justify-center">
        <Button
          size="lg"
          disabled={!file || processing}
          onClick={process}
          className="rounded-full px-8 h-12 text-base font-semibold text-primary-foreground border-0"
          style={{ background: "var(--gradient-primary)", boxShadow: "var(--shadow-elegant)" }}
        >
          {processing ? (
            <><Loader2 className="h-5 w-5 animate-spin" /> Processing receipt…</>
          ) : (
            <><Sparkles className="h-5 w-5" /> Process Receipt</>
          )}
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-14">
        {[
          { t: "Instant OCR", d: "Reads totals, dates, and merchant info in seconds." },
          { t: "Smart categories", d: "Auto-sorts spending into Groceries, Dining, and more." },
          { t: "Beautiful insights", d: "See where your money actually goes each month." },
        ].map((f) => (
          <div key={f.t} className="rounded-2xl bg-card p-5 border border-border" style={{ boxShadow: "var(--shadow-card)" }}>
            <h3 className="font-semibold text-foreground">{f.t}</h3>
            <p className="text-sm text-muted-foreground mt-1">{f.d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
