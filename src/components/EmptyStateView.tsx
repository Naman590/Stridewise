import { ArrowLeft } from 'lucide-react';
import { FILTER_LABELS } from '../data/marketData';
import type { FilterKey } from '../types/stridewise';

interface EmptyStateViewProps {
  kind: 'no_results' | 'withheld_camouflage';
  activeFilters: FilterKey[];
  onClearAll: () => void;
  onRemoveCamouflage?: () => void;
  onBackHome: () => void;
}

export function EmptyStateView({
  kind,
  activeFilters,
  onClearAll,
  onRemoveCamouflage,
  onBackHome,
}: EmptyStateViewProps) {
  const isWithheld = kind === 'withheld_camouflage';

  return (
    <div className="mx-auto max-w-[1200px] px-6 py-12 lg:px-8">
      <button
        type="button"
        onClick={onBackHome}
        className="mb-10 inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-[var(--color-ink-secondary)] transition-colors hover:text-[var(--color-ink)] focus-visible:outline-2 focus-visible:outline-offset-4"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to Home
      </button>

      <div className="max-w-xl rounded-lg border border-[var(--color-line)] bg-[var(--color-surface)] p-10 lg:p-12">
        <p className="text-xs font-medium text-[var(--color-amber-ink)]">
          {isWithheld ? 'Figure withheld' : 'Empty catalogue view'}
        </p>
        <h1 className="mt-2.5 text-2xl font-semibold tracking-tight text-[var(--color-ink)] lg:text-3xl">
          {isWithheld ? 'Camouflage: withheld, fewer than 20 sneakers' : 'No results'}
        </h1>
        <p className="mt-4 text-[15px] leading-relaxed text-[var(--color-ink-secondary)]">
          {isWithheld
            ? 'Stridewise withholds figures based on fewer than 20 sneakers or fewer than 3 retailers so small samples do not mislead your buying or pricing decisions.'
            : 'No stocked sneakers match your current filters. Clear the active filters to return to the full UK Autumn catalogue.'}
        </p>

        {activeFilters.length > 0 && (
          <p className="mt-4 text-xs text-[var(--color-ink-muted)]">
            Active filters: {activeFilters.map((f) => FILTER_LABELS[f]).join(' · ')}
          </p>
        )}

        <div className="mt-8 flex flex-wrap items-center gap-3">
          {isWithheld && onRemoveCamouflage ? (
            <button
              type="button"
              onClick={onRemoveCamouflage}
              className="cursor-pointer rounded-md bg-[var(--color-forest)] px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[var(--color-forest-hover)] focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              Remove Camouflage
            </button>
          ) : (
            <button
              type="button"
              onClick={onClearAll}
              className="cursor-pointer rounded-md bg-[var(--color-forest)] px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[var(--color-forest-hover)] focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              Clear filters
            </button>
          )}

          {isWithheld && activeFilters.length > 1 && (
            <button
              type="button"
              onClick={onClearAll}
              className="cursor-pointer rounded-md border border-[var(--color-line-strong)] bg-[var(--color-surface)] px-5 py-2.5 text-sm font-medium text-[var(--color-ink)] whitespace-nowrap shrink-0 transition-colors hover:border-[var(--color-ink)] focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              Clear all filters
            </button>
          )}

          <button
            type="button"
            onClick={onBackHome}
            className="cursor-pointer px-3 py-2.5 text-sm font-medium text-[var(--color-ink-secondary)] underline decoration-[var(--color-line-strong)] underline-offset-4 whitespace-nowrap shrink-0 transition-colors hover:text-[var(--color-ink)] hover:decoration-[var(--color-ink)] focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            Return to Home
          </button>
        </div>
      </div>
    </div>
  );
}
