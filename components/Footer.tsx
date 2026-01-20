export function Footer() {
  return (
    <footer className="border-t border-border/50 bg-background mt-auto">
      <div className="muji-container py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1">
            <span className="font-medium text-sm tracking-tighter uppercase">Noteworthy</span>
            <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              Simple. Functional. Essential.
            </p>
          </div>
          <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
            &copy; {new Date().getFullYear()} — All Rights Reserved
          </p>
        </div>
      </div>
    </footer>
  );
}
