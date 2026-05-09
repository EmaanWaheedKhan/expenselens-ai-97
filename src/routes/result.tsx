import { createFileRoute, Link } from "@tanstack/react-router";
import { Calendar, Store, DollarSign, Tag, CheckCircle2, ArrowRight, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { mockReceipt } from "@/lib/mock-data";

export const Route = createFileRoute("/result")({
  head: () => ({
    meta: [
      { title: "OCR Result — ExpenseLens" },
      { name: "description", content: "Review the extracted text, total, date and merchant from your receipt." },
      { property: "og:title", content: "OCR Result — ExpenseLens" },
      { property: "og:description", content: "Review the extracted text, total, date and merchant from your receipt." },
    ],
  }),
  component: ResultPage,
});

function StatCard({ icon: Icon, label, value }: { icon: typeof Calendar; label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-card p-5 border border-border" style={{ boxShadow: "var(--shadow-card)" }}>
      <div className="flex items-center gap-2 text-muted-foreground text-xs font-medium uppercase tracking-wide">
        <Icon className="h-4 w-4 text-primary" /> {label}
      </div>
      <div className="mt-2 text-xl font-bold text-foreground">{value}</div>
    </div>
  );
}

function ResultPage() {
  const r = mockReceipt;
  const formattedDate = new Date(r.date).toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" });

  return (
    <section className="mx-auto max-w-5xl px-4 sm:px-6 py-10 sm:py-14">
      <div className="flex items-center gap-2 text-sm text-primary font-medium mb-3">
        <CheckCircle2 className="h-4 w-4" /> Receipt processed successfully
      </div>
      <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">OCR Result</h1>
      <p className="text-muted-foreground mt-2">Here's what we pulled from your receipt.</p>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
        <StatCard icon={DollarSign} label="Amount" value={`$${r.amount.toFixed(2)}`} />
        <StatCard icon={Calendar} label="Date" value={formattedDate} />
        <StatCard icon={Store} label="Brand" value={r.brand} />
        <StatCard icon={Tag} label="Category" value={r.category} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 mt-8">
        <div className="lg:col-span-3 rounded-2xl bg-card border border-border overflow-hidden" style={{ boxShadow: "var(--shadow-card)" }}>
          <div className="flex items-center justify-between px-5 py-4 border-b border-border bg-secondary/40">
            <div className="flex items-center gap-2">
              <FileText className="h-4 w-4 text-primary" />
              <h2 className="font-semibold text-foreground">Extracted text</h2>
            </div>
            <span className="text-xs text-muted-foreground">99.2% confidence</span>
          </div>
          <pre className="p-5 text-sm font-mono text-foreground whitespace-pre-wrap leading-relaxed max-h-[420px] overflow-auto">
{r.rawText}
          </pre>
        </div>

        <div className="lg:col-span-2 rounded-2xl bg-card border border-border p-5" style={{ boxShadow: "var(--shadow-card)" }}>
          <h2 className="font-semibold text-foreground">Line items</h2>
          <ul className="mt-3 divide-y divide-border">
            {r.lines.map((l) => (
              <li key={l.name} className="flex items-center justify-between py-2.5 text-sm">
                <span className="text-foreground">{l.name}</span>
                <span className="font-medium text-foreground">${l.price.toFixed(2)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 pt-4 border-t border-border flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Total</span>
            <span className="text-xl font-bold" style={{ color: "var(--primary)" }}>${r.amount.toFixed(2)}</span>
          </div>
        </div>
      </div>

      <div className="mt-10 flex flex-wrap gap-3 justify-end">
        <Button asChild variant="outline" className="rounded-full">
          <Link to="/">Upload another</Link>
        </Button>
        <Button asChild className="rounded-full text-primary-foreground border-0" style={{ background: "var(--gradient-primary)", boxShadow: "var(--shadow-elegant)" }}>
          <Link to="/categories">View categories <ArrowRight className="h-4 w-4" /></Link>
        </Button>
      </div>
    </section>
  );
}
