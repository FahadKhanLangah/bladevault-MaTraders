export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <a href="#top" className="group flex items-center gap-2.5">
      <span className="grid h-9 w-9 place-items-center rounded-md bg-[#E50920]/10 ring-1 ring-[#E50920]/50 transition group-hover:bg-[#E50920]/20">
        <svg viewBox="0 0 32 32" className="h-6 w-6" aria-hidden="true">
          <path
            d="M9 4.5 7.2 26.5M23 4.5 24.8 26.5"
            stroke="#E50920"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <path
            d="M6.2 8.2h5.6M20.2 8.2h5.6"
            stroke="#E50920"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <path
            d="M8.1 6.2 23.2 24.8M23.9 6.2 8.8 24.8"
            stroke="#E50920"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M16 3.2v4.2"
            stroke="#E50920"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span className="leading-none">
        <span className="font-display text-[1.35rem] font-semibold tracking-[0.01em] text-white">
          Ma<span className="text-[#E50920]">Traders</span>
        </span>
        {compact ? null : (
          <span className="mt-0.5 hidden text-[10px] uppercase tracking-[0.28em] text-white/45 sm:block">
            Forge your legend
          </span>
        )}
      </span>
    </a>
  );
}
