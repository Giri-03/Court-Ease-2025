import { Scale } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn("flex items-center gap-2 group", className)}>
      <Scale className="h-8 w-8 text-secondary" />
      <div className="flex flex-col items-start">
        <span className="font-bold text-xl text-primary tracking-tight">
          CourtConnect
        </span>
        <div className="h-0.5 bg-secondary w-1/2" />
      </div>
    </Link>
  );
}
