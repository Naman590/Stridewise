import { ArrowLeft } from 'lucide-react';
import {
  formatNumber,
  getSegmentScopeId,
  MARKET_CONTEXT,
  matchPriceToSegment,
  PRICE_SEGMENTS,
} from '../data/marketData';
import type { EvaluatedFilterState, ListScopeId } from '../types/stridewise';

interface ChargeDetailViewProps {
  targetPrice: number;
  onChangePrice: (price: number) => void;
  evaluatedState: EvaluatedFilterState;
  onOpenList: (scopeId: ListScopeId) => void;
  onBackHome: () => void;
}

const SCALE_MIN = 20;
const SCALE_MAX = 220;

const toPercent = (value: number) => {
  const clamped = Math.max(SCALE_MIN, Math.min(SCALE_MAX, value));
  return ((clamped - SCALE_MIN) / (SCALE_MAX - SCALE_MIN)) * 100;
};

const NUMBER_LINK_CLASS =
  'cursor-pointer underline decoration-[var(--color-line-strong)] underline-offset-4 transition-colors hover:text-[var(--color-forest)] hover:decoration-[var(--color-forest)] focus-visible:outline-2 focus-visible:outline-offset-2 tabular-nums';

export function ChargeDetailView({
  targetPrice,
  onChangePrice,
  evaluatedState,
  onOpenList,
  onBackHome,
}: ChargeDetailViewProps) {
  const isUnknownCombined = evaluatedState.status === 'unknown_combined';
  const safePrice = targetPrice > 0 ? targetPrice : 90;
  const priceMatch = matchPriceToSegment(safePrice);
  const priceMarkerPct = toPercent(safePrice);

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

      {/* Header with inline editable price */}
      <div className="mb-10 flex flex-col gap-6 border-b border-[var(--color-line)] pb-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-xl">
          <p className="text-xs font-medium text-[var(--color-ink-muted)]">
            Charge detail · {MARKET_CONTEXT.region} · {MARKET_CONTEXT.season}
          </p>
          <h1 className="mt-2 text-[clamp(1.75rem,3vw,2.25rem)] font-semibold leading-tight tracking-tight text-[var(--color-ink)]">
            Compare your price by segment
          </h1>
          <p className="mt-3 text-[15px] leading-relaxed text-[var(--color-ink-secondary)]">
            {isUnknownCombined ? (
              <>
                Segment price bands below show the full baseline. Combined sneaker and retailer counts for your active filters are unknown.
              </>
            ) : (
              <>
                At{' '}
                <span
                  className="tabular-nums font-semibold text-[var(--color-ink)]"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  £{safePrice}
                </span>
                , your sneaker sits:{' '}
                <span className="font-medium text-[var(--color-ink)]">{priceMatch.summary}.</span>
              </>
            )}
          </p>
        </div>

        <div className="flex flex-col items-start gap-1.5 lg:items-end">
          <label
            htmlFor="detail-target-price"
            className="text-xs font-medium text-[var(--color-ink-muted)]"
          >
            Your planned price
          </label>
          <div className="inline-flex items-baseline rounded-md border border-[var(--color-line-strong)] bg-[var(--color-surface)] px-4 py-2 focus-within:border-[var(--color-forest)] focus-within:ring-2 focus-within:ring-[var(--color-forest)]/15">
            <span
              className="mr-1.5 text-xl font-medium text-[var(--color-ink-muted)]"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              £
            </span>
            <input
              id="detail-target-price"
              type="number"
              min={1}
              max={999}
              step={1}
              value={targetPrice || ''}
              onChange={(e) => {
                const parsed = parseInt(e.target.value, 10);
                onChangePrice(Number.isNaN(parsed) ? 0 : Math.max(0, Math.min(999, parsed)));
              }}
              aria-label="Your planned price in pounds"
              className="tabular-nums w-24 bg-transparent text-2xl font-semibold text-[var(--color-ink)] focus:outline-none"
              style={{ fontFamily: 'var(--font-mono)' }}
            />
          </div>
        </div>
      </div>

      {/* Single-elevation comparison table */}
      <div className="overflow-x-auto rounded-lg border border-[var(--color-line)] bg-[var(--color-surface)]">
        <table className="w-full min-w-[760px] border-collapse text-left">
          <thead>
            <tr className="border-b border-[var(--color-line)] text-xs font-medium text-[var(--color-ink-muted)]">
              <th scope="col" className="px-6 py-4 font-medium">Segment</th>
              <th scope="col" className="px-6 py-4 font-medium">Middle half</th>
              <th scope="col" className="w-[260px] px-6 py-4 font-medium">
                <div className="flex items-center justify-between">
                  <span>£24 – £210 position</span>
                  <span
                    className="tabular-nums text-[var(--color-forest)]"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    You: £{safePrice}
                  </span>
                </div>
              </th>
              <th scope="col" className="px-6 py-4 text-right font-medium">Typical</th>
              <th scope="col" className="px-6 py-4 text-right font-medium">Stocked sneakers</th>
              <th scope="col" className="px-6 py-4 text-right font-medium">Retailers</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-[var(--color-line)] text-sm">
            {PRICE_SEGMENTS.map((segment) => {
              const scopeId = getSegmentScopeId(segment.id);
              const isMatch = priceMatch.exact.some((s) => s.id === segment.id);
              const leftPct = toPercent(segment.rangeMin);
              const widthPct = Math.max(4, toPercent(segment.rangeMax) - leftPct);
              const typicalPct = toPercent(segment.typicalPrice);

              return (
                <tr
                  key={segment.id}
                  className={`transition-colors hover:bg-[var(--color-canvas)] ${
                    isMatch ? 'bg-[var(--color-forest-soft)]/70' : ''
                  }`}
                >
                  <td className="px-6 py-5">
                    <button
                      type="button"
                      onClick={() => onOpenList(scopeId)}
                      className="cursor-pointer text-left font-semibold text-[var(--color-ink)] transition-colors hover:text-[var(--color-forest)] focus-visible:outline-2 focus-visible:outline-offset-2"
                    >
                      {segment.name}
                    </button>
                    {isMatch && (
                      <span className="ml-2 text-xs font-medium text-[var(--color-forest)]">
                        · Your price fits
                      </span>
                    )}
                  </td>

                  <td
                    className="px-6 py-5 tabular-nums text-[var(--color-ink)]"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    <button
                      type="button"
                      onClick={() => onOpenList(scopeId)}
                      className={NUMBER_LINK_CLASS}
                    >
                      £{segment.rangeMin}–£{segment.rangeMax}
                    </button>
                  </td>

                  {/* Simple single-axis horizontal range track (not a complex chart) */}
                  <td className="px-6 py-5">
                    <div
                      className="relative h-5 w-full"
                      role="img"
                      aria-label={`${segment.name} middle half £${segment.rangeMin} to £${segment.rangeMax}, typical £${segment.typicalPrice}, your price £${safePrice}`}
                    >
                      {/* Base axis line */}
                      <div className="absolute top-1/2 right-0 left-0 h-[2px] -translate-y-1/2 rounded-full bg-[var(--color-surface-muted)]" />
                      {/* Middle half range span */}
                      <div
                        className={`absolute top-1/2 h-2.5 -translate-y-1/2 rounded-sm ${
                          isMatch ? 'bg-[var(--color-forest)]/30' : 'bg-[var(--color-line-strong)]'
                        }`}
                        style={{ left: `${leftPct}%`, width: `${widthPct}%` }}
                      />
                      {/* Typical price notch */}
                      <div
                        className="absolute top-1/2 h-3.5 w-[2px] -translate-x-1/2 -translate-y-1/2 bg-[var(--color-ink-secondary)]"
                        style={{ left: `${typicalPct}%` }}
                        title={`Typical £${segment.typicalPrice}`}
                      />
                      {/* Editable user price marker */}
                      <div
                        className="absolute top-1/2 h-5 w-[2px] -translate-x-1/2 -translate-y-1/2 bg-[var(--color-forest)]"
                        style={{ left: `${priceMarkerPct}%` }}
                        title={`Your price £${safePrice}`}
                      />
                    </div>
                  </td>

                  <td
                    className="px-6 py-5 text-right tabular-nums text-[var(--color-ink)]"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    <button
                      type="button"
                      onClick={() => onOpenList(scopeId)}
                      className={NUMBER_LINK_CLASS}
                    >
                      £{segment.typicalPrice}
                    </button>
                  </td>

                  <td
                    className="px-6 py-5 text-right tabular-nums"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    {isUnknownCombined ? (
                      <button
                        type="button"
                        onClick={() => onOpenList(scopeId)}
                        className="cursor-pointer font-medium text-[var(--color-amber-ink)] underline decoration-[var(--color-amber-line)] underline-offset-4 hover:decoration-[var(--color-amber-ink)]"
                      >
                        [count]
                      </button>
                    ) : (
                      <span className="text-[var(--color-ink)]">
                        <button
                          type="button"
                          onClick={() => onOpenList(scopeId)}
                          className={NUMBER_LINK_CLASS}
                        >
                          {segment.count}
                        </button>{' '}
                        <span className="text-xs text-[var(--color-ink-muted)]">
                          ({segment.sharePercent}%)
                        </span>
                      </span>
                    )}
                  </td>

                  <td
                    className="px-6 py-5 text-right tabular-nums"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    {isUnknownCombined ? (
                      <button
                        type="button"
                        onClick={() => onOpenList(scopeId)}
                        className="cursor-pointer font-medium text-[var(--color-amber-ink)] underline decoration-[var(--color-amber-line)] underline-offset-4 hover:decoration-[var(--color-amber-ink)]"
                      >
                        [count]
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onOpenList(scopeId)}
                        className={NUMBER_LINK_CLASS}
                      >
                        {segment.retailers}
                      </button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>

          <tfoot>
            <tr className="border-t border-[var(--color-line)] bg-[var(--color-canvas)] text-xs text-[var(--color-ink-secondary)]">
              <td className="px-6 py-3.5 font-medium text-[var(--color-ink)]">All segments</td>
              <td className="px-6 py-3.5">—</td>
              <td className="px-6 py-3.5">
                Dark line marks your price. Short grey notch marks segment typical.
              </td>
              <td className="px-6 py-3.5 text-right">—</td>
              <td
                className="px-6 py-3.5 text-right tabular-nums"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                {isUnknownCombined ? (
                  <span className="font-medium text-[var(--color-amber-ink)]">[count]</span>
                ) : (
                  <button
                    type="button"
                    onClick={() => onOpenList('all')}
                    className={NUMBER_LINK_CLASS}
                  >
                    {formatNumber(MARKET_CONTEXT.totalSneakers)}
                  </button>
                )}
              </td>
              <td
                className="px-6 py-3.5 text-right tabular-nums"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                {isUnknownCombined ? (
                  <span className="font-medium text-[var(--color-amber-ink)]">[count]</span>
                ) : (
                  <button
                    type="button"
                    onClick={() => onOpenList('all')}
                    className={NUMBER_LINK_CLASS}
                  >
                    {MARKET_CONTEXT.totalRetailers}
                  </button>
                )}
              </td>
            </tr>
          </tfoot>
        </table>
      </div>

      <p className="mt-4 text-xs text-[var(--color-ink-muted)]">
        Stocked counts cover UK Autumn across 46 retailers. Percentages are shown next to every count and rounded to whole numbers.
      </p>
    </div>
  );
}
