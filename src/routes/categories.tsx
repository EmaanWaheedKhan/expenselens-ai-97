import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { categories, recentExpenses } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/categories")({
  head: () => ({
    meta: [
      { title: "Expense Categories — ExpenseLens" },
      { name: "description", content: "See your spending broken down by category with recent expenses." },
      { property: "og:title", content: "Expense Categories — ExpenseLens" },
      { property: "og:description", content: "See your spending broken down by category with recent expenses." },
    ],
  }),
  component: CategoriesPage,
});

function CategoriesPage() {
  const [active, setActive] = useState<string>("All");
  const total = categories.reduce((s, c) => s + c.total, 0);
  const filtered = active === "All" ? recentExpenses : recentExpenses.filter((e) => e.category === active);

  return (
    <section className="mx-auto max-w-6xl px-4 sm:px-6 py-10 sm:py-14">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">Expense Categories</h1>
          <p className="text-muted-foreground mt-2">Your spending across {categories.length} categories this month.</p>
        </div>
        <div className="rounded-2xl px-5 py-3 text-primary-foreground" style={{ background: "var(--gradient-primary)", boxShadow: "var(--shadow-elegant)" }}>
          <div className="text-xs uppercase tracking-wide opacity-80">Total spent</div>
          <div className="text-2xl font-bold">${total.toFixed(2)}</div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mt-8">
        {categories.map((c) => {
          const isActive = active === c.name;
          const pct = (c.total / total) * 100;
          return (
            <button
              key={c.name}
              onClick={() => setActive(isActive ? "All" : c.name)}
              className={cn(
                "text-left rounded-2xl p-4 border bg-card transition-all hover:-translate-y-0.5",
                isActive ? "border-primary ring-2 ring-primary/20" : "border-border",
              )}
              style={{ boxShadow: "var(--shadow-card)" }}
            >
              <div className="flex items-center justify-between">
                <div className="h-10 w-10 rounded-xl flex items-center justify-center text-xl" style={{ backgroundColor: `color-mix(in oklab, ${c.color} 18%, transparent)` }}>
                  {c.icon}
                </div>
                <span className="text-xs text-muted-foreground">{c.count}</span>
              </div>
              <div className="mt-3 text-sm font-medium text-foreground">{c.name}</div>
              <div className="mt-1 text-lg font-bold text-foreground">${c.total.toFixed(2)}</div>
              <div className="mt-2 h-1.5 w-full rounded-full bg-secondary overflow-hidden">
                <div className="h-full rounded-full" style={{ width: `${pct}%`, backgroundColor: c.color }} />
              </div>
            </button>
          );
        })}
      </div>

      <div className="mt-10 rounded-2xl bg-card border border-border overflow-hidden" style={{ boxShadow: "var(--shadow-card)" }}>
        <div className="flex items-center justify-between px-5 py-4 border-b border-border bg-secondary/40">
          <h2 className="font-semibold text-foreground">
            {active === "All" ? "All expenses" : `${active} expenses`}
          </h2>
          {active !== "All" && (
            <button onClick={() => setActive("All")} className="text-xs font-medium text-primary hover:underline">
              Clear filter
            </button>
          )}
        </div>
        <ul className="divide-y divide-border">
          {filtered.map((e) => {
            const cat = categories.find((c) => c.name === e.category);
            return (
              <li key={e.id} className="flex items-center justify-between px-5 py-4 hover:bg-accent/40 transition-colors">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="h-10 w-10 rounded-xl flex items-center justify-center text-lg shrink-0" style={{ backgroundColor: `color-mix(in oklab, ${cat?.color ?? "var(--primary)"} 18%, transparent)` }}>
                    {cat?.icon ?? "🧾"}
                  </div>
                  <div className="min-w-0">
                    <div className="font-medium text-foreground truncate">{e.brand}</div>
                    <div className="text-xs text-muted-foreground">
                      {new Date(e.date).toLocaleDateString(undefined, { month: "short", day: "numeric" })} · {e.category}
                    </div>
                  </div>
                </div>
                <div className="font-semibold text-foreground">${e.amount.toFixed(2)}</div>
              </li>
            );
          })}
          {filtered.length === 0 && (
            <li className="px-5 py-10 text-center text-sm text-muted-foreground">No expenses in this category yet.</li>
          )}
        </ul>
      </div>
    </section>
  );
}
