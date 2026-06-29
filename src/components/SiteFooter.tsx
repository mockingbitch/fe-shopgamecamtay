import { siteConfig } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-line bg-surface/50">
      {/* Vạch neon mảnh phân tách footer. */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-neon/50 to-transparent" />
      <div className="mx-auto max-w-6xl px-4 py-10 text-sm text-muted">
        <p className="font-display text-base font-bold text-gradient">
          {siteConfig.name}
        </p>
        <p className="mt-2 max-w-xl">{siteConfig.description}</p>
        <p className="mt-6 text-xs text-muted/70">
          © {siteConfig.name}. Game &amp; tay cầm Nintendo, Switch và phụ kiện chính hãng.
        </p>
      </div>
    </footer>
  );
}
