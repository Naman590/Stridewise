import { X } from 'lucide-react';
import { FILTER_LABELS, FILTER_OPTIONS } from '../data/marketData';
import type { EvaluatedFilterState, FilterKey } from '../types/stridewise';

interface FilterBarProps {
  activeFilters: FilterKey[];
  evaluatedState: EvaluatedFilterState;
  onToggleFilter: (key: FilterKey) => void;
  onRemoveFilter: (key: FilterKey) => void;
  onClearAll: () => void;
}

export function FilterBar({
  activeFilters,
  evaluatedState,
  onToggleFilter,
  onRemoveFilter,
  onClearAll,
}: FilterBarProps) {
  return (
    <section
      aria-label="Catalogue filters"
      className="border-b border-[var(--color-line)] bg-[var(--color-canvas)]"
    >
      <div className="mx-auto max-w-[1200px] px-6 py-3.5 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1.5 text-xs font-medium text-[var(--color-ink-muted)] whitespace-nowrap shrink-0">
              Filter by
            </span>
            {FILTER_OPTIONS.map((option) => {
              const isActive = activeFilters.includes(option.key);
              return (
                <button
                  key={option.key}
                  type="button"
                  onClick={() => onToggleFilter(option.key)}
                  aria-pressed={isActive}
                  className={`cursor-pointer rounded-md border px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${
                    isActive
                      ? 'border-[var(--color-forest)] bg-[var(--color-forest)] text-white hover:bg-[var(--color-forest-hover)]'
                      : 'border-[var(--color-line)] bg-[var(--color-surface)] text-[var(--color-ink-secondary)] hover:border-[var(--color-line-strong)] hover:text-[var(--color-ink)]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>

          {activeFilters.length > 0 && (
            <button
              type="button"
              onClick={onClearAll}
              className="cursor-pointer text-xs font-medium text-[var(--color-ink)] underline decoration-[var(--color-line-strong)] underline-offset-4 whitespace-nowrap shrink-0 transition-colors hover:decoration-[var(--color-ink)] focus-visible:outline-2 focus-visible:outline-offset-4"
            >
              Clear all
            </button>
          )}
        </div>

        {activeFilters.length > 0 && (
          <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-[var(--color-line)] pt-3">
            <span className="mr-1 text-xs text-[var(--color-ink-muted)] whitespace-nowrap shrink-0">
              Active filters
            </span>
            {activeFilters.map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => onRemoveFilter(key)}
                aria-label={`Remove filter ${FILTER_LABELS[key]}`}
                className="group inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[var(--color-line-strong)] bg-[var(--color-surface-muted)] px-2.5 py-1 text-xs font-medium text-[var(--color-ink)] whitespace-nowrap shrink-0 transition-colors hover:border-[var(--color-ink)] focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                <span>{FILTER_LABELS[key]}</span>
                <X className="h-3.5 w-3.5 text-[var(--color-ink-muted)] transition-colors group-hover:text-[var(--color-ink)]" aria-hidden="true" />
              </button>
            ))}

            {evaluatedState.status === 'unknown_combined' && (
              <span className="ml-2 text-xs text-[var(--color-amber-ink)]">
                Combined figures are unknown · showing [count] placeholders
              </span>
            )}
            {evaluatedState.status === 'withheld_camouflage' && (
              <span className="ml-2 text-xs text-[var(--color-amber-ink)]">
                Withheld · fewer than 20 sneakers
              </span>
            )}
            {evaluatedState.status === 'no_results' && (
              <span className="ml-2 text-xs text-[var(--color-amber-ink)]">
                No matching sneakers for this filter combination
              </span>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
