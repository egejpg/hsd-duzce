import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export function BackLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="mb-3 inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-brand">
      <ArrowLeft className="h-4 w-4" /> {children}
    </Link>
  );
}
