import { Link } from "react-router-dom";

export function NotFoundPage() {
  return (
    <div className="max-w-2xl mx-auto px-6 py-28 text-center space-y-5">
      <span className="font-mono-label text-[11px] text-[#C41E3A]">Error / 404</span>
      <h1 className="font-display text-[110px] leading-none text-[#F5F5F0]">
        4<span className="text-[#D4AF37]">0</span>4
      </h1>
      <p className="text-sm text-[#A3A098]">
        That page is not here. Nothing simulated — the link is just wrong.
      </p>
      <Link
        to="/"
        className="inline-block border border-[#D4AF37] bg-[#D4AF37]/10 px-6 py-3 font-mono-label text-[11px] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black transition-colors"
      >
        ← Back to portfolio
      </Link>
    </div>
  );
}
