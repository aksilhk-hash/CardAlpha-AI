const items = [
  "Dashboard",
  "Collection",
  "Analyse",
  "Market",
  "Watchlist",
  "Social Studio",
  "Apprendre",
];

export function Sidebar() {
  return (
    <aside className="hidden min-h-screen w-64 border-r border-white/10 bg-black/20 p-5 lg:block">
      <div className="mb-8">
        <div className="text-xl font-semibold tracking-tight">
          CardAlpha
          <span className="alpha-gradient-text"> AI</span>
        </div>

        <p className="mt-1 text-xs text-zinc-500">
          Trading Card Intelligence
        </p>
      </div>

      <nav className="space-y-1">
        {items.map((item, index) => (
          <button
            key={item}
            className={[
              "w-full rounded-xl px-3 py-2.5 text-left text-sm transition",
              index === 0
                ? "bg-white/8 text-white"
                : "text-zinc-400 hover:bg-white/5 hover:text-white",
            ].join(" ")}
          >
            {item}
          </button>
        ))}
      </nav>

      <div className="mt-10 rounded-2xl border border-violet-400/15 bg-violet-400/5 p-4">
        <p className="text-xs font-medium uppercase tracking-wider text-violet-300">
          CardAlpha Intelligence
        </p>

        <p className="mt-2 text-xs leading-5 text-zinc-500">
          Analyse, opportunités et recommandations intelligentes.
        </p>
      </div>
    </aside>
  );
}