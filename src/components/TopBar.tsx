import type { ScreenId } from '../types/stridewise';

interface TopBarProps {
  activeScreen: ScreenId;
  onNavigate: (screen: ScreenId) => void;
  onOpenSuedeGum: () => void;
}

const NAV_ITEMS: { id: ScreenId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'charge', label: 'Charge' },
  { id: 'list', label: 'Sneakers' },
];

const STATIC_MARKET = ['Sneakers', 'United Kingdom', 'Autumn'] as const;

export function TopBar({ activeScreen, onNavigate, onOpenSuedeGum }: TopBarProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-[var(--color-line)] bg-[var(--color-canvas)]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-6 px-6 lg:px-8">
        {/* Zone 1: Wordmark + static market picker */}
        <div className="flex items-center gap-4 min-w-0 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="cursor-pointer whitespace-nowrap shrink-0 font-[var(--font-display)] text-lg font-semibold tracking-tight text-[var(--color-ink)] transition-opacity hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-4"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Stridewise
          </button>

          <span
            aria-hidden="true"
            className="hidden h-5 w-px bg-[var(--color-line-strong)] sm:block"
          />

          <div
            role="group"
            aria-label="Selected market: Sneakers, United Kingdom, Autumn"
            className="hidden sm:flex items-center gap-3 rounded-md border border-[var(--color-line)] bg-[var(--color-surface)] px-3 py-1.5"
          >
            {STATIC_MARKET.map((label, index) => (
              <div key={label} className="flex items-center gap-1.5 whitespace-nowrap shrink-0">
                {index > 0 && (
                  <span aria-hidden="true" className="mr-1.5 h-3 w-px bg-[var(--color-line)]" />
                )}
                <span className="text-xs font-medium text-[var(--color-ink-secondary)]">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav aria-label="Primary" className="flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive = activeScreen === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  if (item.id === 'list') {
                    onOpenSuedeGum();
                  } else {
                    onNavigate(item.id);
                  }
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative cursor-pointer py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 ${
                  isActive
                    ? 'text-[var(--color-ink)]'
                    : 'text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute right-0 -bottom-[17px] left-0 h-[2px] bg-[var(--color-forest)]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center shrink-0">
          {activeScreen === 'home' ? (
            <button
              type="button"
              onClick={onOpenSuedeGum}
              className="cursor-pointer rounded-md bg-[var(--color-forest)] px-4 py-2 text-xs font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[var(--color-forest-hover)] focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              Suede + gum list
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="cursor-pointer rounded-md border border-[var(--color-line-strong)] bg-[var(--color-surface)] px-4 py-2 text-xs font-medium text-[var(--color-ink)] whitespace-nowrap shrink-0 transition-colors hover:border-[var(--color-ink)] focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              Back to Home
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
