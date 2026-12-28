import { Link } from "react-router-dom";

export function NotFoundPage() {
  return (
    <div className="max-w-2xl mx-auto px-6 py-28 text-center space-y-5">
      <span className="type-label text-crimson">Error / 404</span>
      <h1 className="type-wordmark leading-none text-ice">
        4<span className="text-lime">0</span>4
      </h1>
      <p className="type-body measure mx-auto text-mist/70">
        That page is not here. Nothing simulated — the link is just wrong.
      </p>
      <Link
        to="/"
        className="type-label inline-flex min-h-[44px] items-center border border-lime bg-lime/10 px-6 text-lime hover:bg-lime hover:text-ink transition-colors"
      >
        ← Back to portfolio
      </Link>
    </div>
  );
}
