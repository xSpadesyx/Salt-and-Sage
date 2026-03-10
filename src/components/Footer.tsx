export function Footer() {
  return (
    <footer className="border-t border-sage-muted bg-warm-white mt-16">
      <div className="page-shell py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <img src="/logo.png" alt="Salt & Sage" className="h-7 w-7 rounded-full object-cover" />
            <span className="text-sm font-medium text-charcoal">Salt & Sage</span>
          </div>
          <p className="text-xs text-warm-gray">A personal recipe collection</p>
        </div>
      </div>
    </footer>
  );
}
