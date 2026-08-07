export function TopBar() {
  return (
    <header className="flex h-16 items-center justify-between border-b border-white/10 px-5 sm:px-7">
      <div>
        <p className="text-sm font-medium text-white">Dashboard</p>
        <p className="text-xs text-zinc-500">
          Vue d’ensemble de votre collection
        </p>
      </div>

      <div className="flex items-center gap-3">
        <button className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-zinc-300 hover:bg-white/10">
          Rechercher
        </button>

        <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-sm font-medium">
          CA
        </div>
      </div>
    </header>
  );
}