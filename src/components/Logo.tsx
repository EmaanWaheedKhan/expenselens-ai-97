import { Link } from "@tanstack/react-router";
import { ScanLine } from "lucide-react";

export function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2 font-bold text-lg">
      <div className="h-9 w-9 rounded-xl flex items-center justify-center text-primary-foreground" style={{ background: "var(--gradient-primary)" }}>
        <ScanLine className="h-5 w-5" />
      </div>
      <span className="tracking-tight">ExpenseLens</span>
    </Link>
  );
}
