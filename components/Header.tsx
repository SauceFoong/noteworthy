import Link from "next/link";

export function Header() {
  return (
    <header className="w-full border-b border-border/50 bg-background/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="muji-container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <span className="font-medium text-lg tracking-tighter uppercase">Noteworthy</span>
        </Link>
        <nav className="flex items-center gap-8">
          <Link
            href="/"
            className="text-xs uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors"
          >
            Collection
          </Link>
          <Link
            href="/admin"
            className="text-xs uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors"
          >
            Admin
          </Link>
        </nav>
      </div>
    </header>
  );
}
