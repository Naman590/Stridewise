import { ArrowLeft, Search, X } from 'lucide-react';
import {
  filterExampleCards,
  formatNumber,
  LIST_SCOPES,
  SNEAKER_CARDS,
} from '../data/marketData';
import type { EvaluatedFilterState, FilterKey, ListScopeId } from '../types/stridewise';
import { SneakerPhotoCard } from './SneakerPhotoCard';

interface SneakerListViewProps {
  scopeId: ListScopeId;
  activeFilters: FilterKey[];
  evaluatedState: EvaluatedFilterState;
  searchQuery: string;
  onChangeSearch: (value: string) => void;
  onSelectScope: (scopeId: ListScopeId) => void;
  onClearAllFilters: () => void;
  onBackHome: () => void;
}

const QUICK_SCOPES: { id: ListScopeId; label: string }[] = [
  { id: 'suede_gum', label: 'Suede + gum (164)' },
  { id: 'white_leather_flat', label: 'White leather + flat (386)' },
  { id: 'all', label: 'All sneakers (2,180)' },
];

export function SneakerListView({
  scopeId,
  activeFilters,
  evaluatedState,
  searchQuery,
  onChangeSearch,
  onSelectScope,
  onClearAllFilters,
  onBackHome,
}: SneakerListViewProps) {
  const scope = LIST_SCOPES[scopeId];
  const isUnknownCombined = evaluatedState.status === 'unknown_combined';

  const visibleCards = filterExampleCards(
    SNEAKER_CARDS,
    scopeId,
    activeFilters,
    searchQuery
  );

  // If user searches something with 0 matches, show crisp inline No results state
  const hasSearchEmpty = visibleCards.length === 0 && searchQuery.trim().length > 0;

  return (
    <div className="mx-auto max-w-[1200px] px-6 py-10 lg:px-8 lg:py-14">
      <button
        type="button"
        onClick={onBackHome}
        className="mb-8 inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-[var(--color-ink-secondary)] transition-colors hover:text-[var(--color-ink)] focus-visible:outline-2 focus-visible:outline-offset-4"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to Home
      </button>

      {/* Header */}
      <div className="mb-8 flex flex-col gap-6 border-b border-[var(--color-line)] pb-8 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs font-medium text-[var(--color-ink-muted)]">
            Sneaker list · UK · Autumn
          </p>
          <h1 className="mt-2 text-[clamp(1.75rem,3vw,2.25rem)] font-semibold leading-tight tracking-tight text-[var(--color-ink)]">
            {scope.title}
          </h1>
          <p className="mt-3 text-[15px] text-[var(--color-ink-secondary)]">
            {isUnknownCombined ? (
              <>
                <span
                  className="tabular-nums font-medium text-[var(--color-amber-ink)]"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  [count]
                </span>{' '}
                sneakers stocked ·{' '}
                <span
                  className="tabular-nums font-medium text-[var(--color-amber-ink)]"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  [count]
                </span>{' '}
                retailers · Combined figures unknown
              </>
            ) : (
              <>
                {scope.knownCount !== null ? (
                  <>
                    <span
                      className="tabular-nums font-semibold text-[var(--color-ink)]"
                      style={{ fontFamily: 'var(--font-mono)' }}
                    >
                      {formatNumber(scope.knownCount)}
                    </span>{' '}
                    sneakers
                    {scope.knownSharePercent !== null ? (
                      <span
                        className="tabular-nums text-[var(--color-ink-muted)]"
                        style={{ fontFamily: 'var(--font-mono)' }}
                      >
                        {' '}
                        ({scope.knownSharePercent}%)
                      </span>
                    ) : null}
                  </>
                ) : (
                  <span className="text-[var(--color-ink-muted)]">Total count unknown</span>
                )}
                {' · '}
                {scope.knownRetailers !== null ? (
                  <>
                    <span
                      className="tabular-nums font-semibold text-[var(--color-ink)]"
                      style={{ fontFamily: 'var(--font-mono)' }}
                    >
                      {scope.knownRetailers}
                    </span>{' '}
                    {scope.knownRetailers === 1 ? 'retailer' : 'retailers'}
                  </>
                ) : null}
              </>
            )}
          </p>
          {scope.withheldNote && !isUnknownCombined && (
            <p className="mt-2 text-xs text-[var(--color-amber-ink)]">{scope.withheldNote}</p>
          )}
        </div>

        {/* Simple search input */}
        <div className="relative w-full max-w-xs">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--color-ink-muted)]"
            aria-hidden="true"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onChangeSearch(e.target.value)}
            placeholder="Search name or retailer"
            aria-label="Search sneakers by name or retailer"
            className="w-full rounded-md border border-[var(--color-line-strong)] bg-[var(--color-surface)] py-2 pr-9 pl-10 text-sm text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)] focus:border-[var(--color-forest)] focus:outline-none focus:ring-2 focus:ring-[var(--color-forest)]/15"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onChangeSearch('')}
              aria-label="Clear search"
              className="absolute top-1/2 right-2.5 -translate-y-1/2 cursor-pointer p-1 text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Quick list switcher */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div className="inline-flex flex-wrap items-center gap-1 rounded-md bg-[var(--color-surface-muted)] p-1">
          {QUICK_SCOPES.map((item) => {
            const isActive = scopeId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectScope(item.id)}
                className={`cursor-pointer rounded px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${
                  isActive
                    ? 'bg-[var(--color-surface)] text-[var(--color-ink)] shadow-xs'
                    : 'text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <p className="text-xs text-[var(--color-ink-muted)]">
          Showing representative example cards stocked · photos are studio illustrations
        </p>
      </div>

      {/* Unknown combined figures notice (never invent counts or show zero) */}
      {isUnknownCombined ? (
        <div className="rounded-lg border border-[var(--color-amber-line)] bg-[var(--color-amber-surface)] p-8">
          <h2 className="text-lg font-semibold text-[var(--color-ink)]">
            Combined total unknown — [count] sneakers
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--color-ink-secondary)]">
            Exact counts and retailer totals for this combined filter selection are not available, so Stridewise displays <span className="font-medium text-[var(--color-amber-ink)]" style={{ fontFamily: 'var(--font-mono)' }}>[count]</span> instead of zero. Clear the combined filters to return to the full verified counts.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onClearAllFilters}
              className="cursor-pointer rounded-md bg-[var(--color-forest)] px-4 py-2 text-xs font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[var(--color-forest-hover)] focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              Clear filters
            </button>
            <button
              type="button"
              onClick={onBackHome}
              className="cursor-pointer text-xs font-medium text-[var(--color-ink)] underline decoration-[var(--color-line-strong)] underline-offset-4 hover:decoration-[var(--color-ink)]"
            >
              Back to Home
            </button>
          </div>
        </div>
      ) : hasSearchEmpty || visibleCards.length === 0 ? (
        <div className="rounded-lg border border-[var(--color-line)] bg-[var(--color-surface)] p-10">
          <h2 className="text-xl font-semibold text-[var(--color-ink)]">No results</h2>
          <p className="mt-2 text-sm text-[var(--color-ink-secondary)]">
            {hasSearchEmpty
              ? `No example listings match “${searchQuery.trim()}”.`
              : 'No example listings match your current filters.'}
          </p>
          <button
            type="button"
            onClick={() => {
              onChangeSearch('');
              onClearAllFilters();
            }}
            className="mt-6 cursor-pointer rounded-md bg-[var(--color-forest)] px-4 py-2 text-xs font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[var(--color-forest-hover)] focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {visibleCards.map((item) => (
            <SneakerPhotoCard
              key={item.id}
              item={item}
              showSaleNote={activeFilters.includes('on_sale')}
            />
          ))}
        </div>
      )}
    </div>
  );
}
