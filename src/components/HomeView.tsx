import { ArrowRight } from 'lucide-react';
import {
  formatNumber,
  getSegmentScopeId,
  IMAGES,
  MAKE_DEFAULT,
  MARKET_CONTEXT,
  matchPriceToSegment,
  PITCH_RETAILERS,
  PITCH_SUMMARY,
  SUEDE_GUM_SUMMARY,
} from '../data/marketData';
import type { EvaluatedFilterState, ListScopeId } from '../types/stridewise';

interface HomeViewProps {
  targetPrice: number;
  onChangePrice: (price: number) => void;
  evaluatedState: EvaluatedFilterState;
  onOpenChargeDetail: () => void;
  onOpenList: (scopeId: ListScopeId) => void;
  onApplySuedeGumFilter: () => void;
}

const NUMBER_LINK_CLASS =
  'cursor-pointer underline decoration-[var(--color-line-strong)] underline-offset-4 transition-colors hover:text-[var(--color-forest)] hover:decoration-[var(--color-forest)] focus-visible:outline-2 focus-visible:outline-offset-2 tabular-nums';

function CountPlaceholder() {
  return (
    <span
      className="tabular-nums font-medium text-[var(--color-amber-ink)]"
      style={{ fontFamily: 'var(--font-mono)' }}
    >
      [count]
    </span>
  );
}

export function HomeView({
  targetPrice,
  onChangePrice,
  evaluatedState,
  onOpenChargeDetail,
  onOpenList,
  onApplySuedeGumFilter,
}: HomeViewProps) {
  const isUnknownCombined = evaluatedState.status === 'unknown_combined';
  const isSuedeGumPreset = evaluatedState.matchedPreset === 'suede_gum';
  const priceMatch = matchPriceToSegment(targetPrice);
  const matchedSegment = priceMatch.nearest;

  const makeTitle = isSuedeGumPreset
    ? 'Suede upper, gum rubber sole.'
    : MAKE_DEFAULT.answer;
  const makeScope: ListScopeId = isSuedeGumPreset ? 'suede_gum' : 'white_leather_flat';
  const makeImage = isSuedeGumPreset ? IMAGES.suedeGumCourt : IMAGES.whiteLeatherFlat;
  const makeAlt = isSuedeGumPreset
    ? 'Sand suede retro court sneaker with gum rubber sole'
    : 'Minimalist white leather low-top sneaker with flat rubber sole';

  return (
    <div className="mx-auto max-w-[1200px] px-6 py-10 lg:px-8 lg:py-14">
      {/* Calm editorial headline + context line */}
      <div className="mb-10 flex flex-col gap-3 border-b border-[var(--color-line)] pb-8 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs font-medium text-[var(--color-ink-muted)]">
            {MARKET_CONTEXT.region} · {MARKET_CONTEXT.season}
          </p>
          <h1 className="mt-2 text-[clamp(1.75rem,3vw,2.25rem)] font-semibold leading-tight tracking-tight text-[var(--color-ink)]">
            Three decisions for your next sneaker
          </h1>
        </div>

        <p className="text-sm text-[var(--color-ink-secondary)]">
          {isUnknownCombined ? (
            <>
              <button
                type="button"
                onClick={() => onOpenList('all')}
                className={NUMBER_LINK_CLASS}
                title="Open sneaker list"
              >
                <CountPlaceholder />
              </button>{' '}
              sneakers stocked ·{' '}
              <button
                type="button"
                onClick={() => onOpenList('all')}
                className={NUMBER_LINK_CLASS}
                title="Open sneaker list"
              >
                <CountPlaceholder />
              </button>{' '}
              retailers · Combined figures unknown
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={() => onOpenList('all')}
                className={NUMBER_LINK_CLASS}
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                {formatNumber(MARKET_CONTEXT.totalSneakers)}
              </button>{' '}
              sneakers stocked by{' '}
              <button
                type="button"
                onClick={() => onOpenList('all')}
                className={NUMBER_LINK_CLASS}
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                {MARKET_CONTEXT.totalRetailers}
              </button>{' '}
              retailers
            </>
          )}
        </p>
      </div>

      {/* Three equal blocks: Make / Charge / Pitch */}
      <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3">
        {/* BLOCK 1: MAKE */}
        <article className="flex flex-col rounded-lg border border-[var(--color-line)] bg-[var(--color-surface)] p-7 lg:p-8">
          <div className="flex items-start justify-between gap-4">
            <h2 className="text-sm font-semibold text-[var(--color-ink-muted)]">Make</h2>
            <div className="h-14 w-20 shrink-0 overflow-hidden rounded-md bg-[var(--color-surface-muted)]">
              <img
                src={makeImage}
                alt={makeAlt}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <p
            className="mt-5 text-[22px] font-semibold leading-snug tracking-tight text-[var(--color-ink)]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {makeTitle}
          </p>

          <p className="mt-4 flex-1 text-sm leading-relaxed text-[var(--color-ink-secondary)]">
            {isUnknownCombined ? (
              <>
                <button
                  type="button"
                  onClick={() => onOpenList(makeScope)}
                  className={NUMBER_LINK_CLASS}
                >
                  <CountPlaceholder />
                </button>{' '}
                of{' '}
                <button
                  type="button"
                  onClick={() => onOpenList('all')}
                  className={NUMBER_LINK_CLASS}
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  {formatNumber(MARKET_CONTEXT.totalSneakers)}
                </button>{' '}
                sneakers (share unknown),{' '}
                <button
                  type="button"
                  onClick={() => onOpenList(makeScope)}
                  className={NUMBER_LINK_CLASS}
                >
                  <CountPlaceholder />
                </button>{' '}
                retailers stocked.
              </>
            ) : isSuedeGumPreset ? (
              <>
                <button
                  type="button"
                  onClick={() => onOpenList('suede_gum')}
                  className={NUMBER_LINK_CLASS}
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  {SUEDE_GUM_SUMMARY.count}
                </button>{' '}
                sneakers stocked across{' '}
                <button
                  type="button"
                  onClick={() => onOpenList('suede_gum')}
                  className={NUMBER_LINK_CLASS}
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  {SUEDE_GUM_SUMMARY.retailers}
                </button>{' '}
                retailers.
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => onOpenList('white_leather_flat')}
                  className={NUMBER_LINK_CLASS}
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  {MAKE_DEFAULT.count}
                </button>{' '}
                of{' '}
                <button
                  type="button"
                  onClick={() => onOpenList('all')}
                  className={NUMBER_LINK_CLASS}
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  {formatNumber(MAKE_DEFAULT.total)}
                </button>{' '}
                sneakers (
                <button
                  type="button"
                  onClick={() => onOpenList('white_leather_flat')}
                  className={NUMBER_LINK_CLASS}
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  {MAKE_DEFAULT.sharePercent}%
                </button>
                ),{' '}
                <button
                  type="button"
                  onClick={() => onOpenList('white_leather_flat')}
                  className={NUMBER_LINK_CLASS}
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  {MAKE_DEFAULT.retailers}
                </button>{' '}
                retailers.
              </>
            )}
          </p>

          <div className="mt-8 border-t border-[var(--color-line)] pt-5">
            <button
              type="button"
              onClick={() => onOpenList(makeScope)}
              className="group inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-[var(--color-forest)] transition-colors hover:text-[var(--color-forest-hover)] focus-visible:outline-2 focus-visible:outline-offset-4"
            >
              <span>View matching sneakers</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </button>
          </div>
        </article>

        {/* BLOCK 2: CHARGE */}
        <article className="flex flex-col rounded-lg border border-[var(--color-line)] bg-[var(--color-surface)] p-7 lg:p-8">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-sm font-semibold text-[var(--color-ink-muted)]">Charge</h2>
            <label
              htmlFor="home-target-price"
              className="text-xs text-[var(--color-ink-muted)]"
            >
              Editable price
            </label>
          </div>

          <div className="mt-5 flex items-baseline gap-2">
            <div className="inline-flex items-baseline rounded-md border border-[var(--color-line-strong)] bg-[var(--color-canvas)] px-3.5 py-2 transition-colors focus-within:border-[var(--color-forest)] focus-within:ring-2 focus-within:ring-[var(--color-forest)]/15">
              <span
                className="mr-1 text-2xl font-medium text-[var(--color-ink-muted)]"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                £
              </span>
              <input
                id="home-target-price"
                type="number"
                min={1}
                max={999}
                step={1}
                value={targetPrice || ''}
                onChange={(e) => {
                  const parsed = parseInt(e.target.value, 10);
                  onChangePrice(Number.isNaN(parsed) ? 0 : Math.max(0, Math.min(999, parsed)));
                }}
                aria-label="Your planned sneaker price in pounds"
                className="tabular-nums w-24 bg-transparent text-3xl font-semibold tracking-tight text-[var(--color-ink)] focus:outline-none"
                style={{ fontFamily: 'var(--font-mono)' }}
              />
            </div>
            <span className="text-sm text-[var(--color-ink-muted)]">RRP</span>
          </div>

          <p className="mt-4 flex-1 text-sm leading-relaxed text-[var(--color-ink-secondary)]">
            {isUnknownCombined ? (
              <>
                {matchedSegment.name} middle half{' '}
                <button
                  type="button"
                  onClick={() => onOpenList(getSegmentScopeId(matchedSegment.id))}
                  className={NUMBER_LINK_CLASS}
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  £{matchedSegment.rangeMin}
                </button>{' '}
                to{' '}
                <button
                  type="button"
                  onClick={() => onOpenList(getSegmentScopeId(matchedSegment.id))}
                  className={NUMBER_LINK_CLASS}
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  £{matchedSegment.rangeMax}
                </button>{' '}
                (
                <button
                  type="button"
                  onClick={() => onOpenList(getSegmentScopeId(matchedSegment.id))}
                  className={NUMBER_LINK_CLASS}
                >
                  <CountPlaceholder />
                </button>{' '}
                sneakers,{' '}
                <button
                  type="button"
                  onClick={() => onOpenList(getSegmentScopeId(matchedSegment.id))}
                  className={NUMBER_LINK_CLASS}
                >
                  <CountPlaceholder />
                </button>{' '}
                retailers).
              </>
            ) : (
              <>
                {priceMatch.exact.length === 1 ? (
                  <>
                    {matchedSegment.name} middle half{' '}
                    <button
                      type="button"
                      onClick={() => onOpenList(getSegmentScopeId(matchedSegment.id))}
                      className={NUMBER_LINK_CLASS}
                      style={{ fontFamily: 'var(--font-mono)' }}
                    >
                      £{matchedSegment.rangeMin}
                    </button>{' '}
                    to{' '}
                    <button
                      type="button"
                      onClick={() => onOpenList(getSegmentScopeId(matchedSegment.id))}
                      className={NUMBER_LINK_CLASS}
                      style={{ fontFamily: 'var(--font-mono)' }}
                    >
                      £{matchedSegment.rangeMax}
                    </button>{' '}
                    (
                    <button
                      type="button"
                      onClick={() => onOpenList(getSegmentScopeId(matchedSegment.id))}
                      className={NUMBER_LINK_CLASS}
                      style={{ fontFamily: 'var(--font-mono)' }}
                    >
                      {matchedSegment.count}
                    </button>{' '}
                    sneakers,{' '}
                    <button
                      type="button"
                      onClick={() => onOpenList(getSegmentScopeId(matchedSegment.id))}
                      className={NUMBER_LINK_CLASS}
                      style={{ fontFamily: 'var(--font-mono)' }}
                    >
                      {matchedSegment.retailers}
                    </button>{' '}
                    retailers).
                  </>
                ) : (
                  <>
                    {priceMatch.summary} (nearest segment has{' '}
                    <button
                      type="button"
                      onClick={() => onOpenList(getSegmentScopeId(matchedSegment.id))}
                      className={NUMBER_LINK_CLASS}
                      style={{ fontFamily: 'var(--font-mono)' }}
                    >
                      {matchedSegment.count}
                    </button>{' '}
                    sneakers,{' '}
                    <button
                      type="button"
                      onClick={() => onOpenList(getSegmentScopeId(matchedSegment.id))}
                      className={NUMBER_LINK_CLASS}
                      style={{ fontFamily: 'var(--font-mono)' }}
                    >
                      {matchedSegment.retailers}
                    </button>{' '}
                    retailers).
                  </>
                )}
              </>
            )}
          </p>

          <div className="mt-8 border-t border-[var(--color-line)] pt-5">
            <button
              type="button"
              onClick={onOpenChargeDetail}
              className="group inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-[var(--color-forest)] transition-colors hover:text-[var(--color-forest-hover)] focus-visible:outline-2 focus-visible:outline-offset-4"
            >
              <span>Compare price segments</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </button>
          </div>
        </article>

        {/* BLOCK 3: PITCH */}
        <article className="flex flex-col rounded-lg border border-[var(--color-line)] bg-[var(--color-surface)] p-7 lg:p-8">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-sm font-semibold text-[var(--color-ink-muted)]">Pitch</h2>
            <span className="text-xs text-[var(--color-ink-muted)]">Top 3 shown</span>
          </div>

          <p
            className="mt-5 text-[22px] font-semibold leading-snug tracking-tight text-[var(--color-ink)]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Retro suede court sneaker,{' '}
            {isUnknownCombined ? (
              <button
                type="button"
                onClick={() => onOpenList('retro_suede_court')}
                className={NUMBER_LINK_CLASS}
              >
                <CountPlaceholder />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onOpenList('retro_suede_court')}
                className={NUMBER_LINK_CLASS}
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                {PITCH_SUMMARY.totalRetailers}
              </button>
            )}{' '}
            retailers.
          </p>

          <ul className="mt-4 flex-1 divide-y divide-[var(--color-line)] border-t border-[var(--color-line)]">
            {PITCH_RETAILERS.map((retailer) => {
              const retailerScope = `retailer_${retailer.id}` as ListScopeId;
              return (
                <li
                  key={retailer.id}
                  className="flex items-baseline justify-between gap-4 py-2.5 text-sm"
                >
                  <button
                    type="button"
                    onClick={() => onOpenList(retailerScope)}
                    className="cursor-pointer truncate text-left font-medium text-[var(--color-ink)] transition-colors hover:text-[var(--color-forest)] focus-visible:outline-2 focus-visible:outline-offset-2"
                  >
                    {retailer.name}
                  </button>
                  <div className="shrink-0 whitespace-nowrap text-right text-xs text-[var(--color-ink-secondary)]">
                    {isUnknownCombined ? (
                      <>
                        <button
                          type="button"
                          onClick={() => onOpenList(retailerScope)}
                          className={NUMBER_LINK_CLASS}
                        >
                          <CountPlaceholder />
                        </button>{' '}
                        matching · typical{' '}
                        <span
                          className="tabular-nums text-[var(--color-amber-ink)]"
                          style={{ fontFamily: 'var(--font-mono)' }}
                        >
                          unknown
                        </span>
                      </>
                    ) : (
                      <>
                        <button
                          type="button"
                          onClick={() => onOpenList(retailerScope)}
                          className={NUMBER_LINK_CLASS}
                          style={{ fontFamily: 'var(--font-mono)' }}
                        >
                          {retailer.matchingCount}
                        </button>{' '}
                        matching · typical{' '}
                        <button
                          type="button"
                          onClick={() => onOpenList(retailerScope)}
                          className={NUMBER_LINK_CLASS}
                          style={{ fontFamily: 'var(--font-mono)' }}
                        >
                          £{retailer.typicalPrice}
                        </button>
                      </>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>

          <div className="mt-6 border-t border-[var(--color-line)] pt-5">
            <button
              type="button"
              onClick={() => onOpenList('retro_suede_court')}
              className="group inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-[var(--color-forest)] transition-colors hover:text-[var(--color-forest-hover)] focus-visible:outline-2 focus-visible:outline-offset-4"
            >
              <span>See retro court list</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </button>
          </div>
        </article>
      </div>

      {/* Quiet secondary entry to the featured Suede upper + gum rubber sole list */}
      <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-[var(--color-line)] pt-6 sm:flex-row sm:items-center">
        <p className="text-sm text-[var(--color-ink-secondary)]">
          Featured material pair:{' '}
          <span className="font-medium text-[var(--color-ink)]">
            Suede upper + gum rubber sole
          </span>{' '}
          ·{' '}
          {isUnknownCombined ? (
            <>
              <button
                type="button"
                onClick={() => onOpenList('suede_gum')}
                className={NUMBER_LINK_CLASS}
              >
                <CountPlaceholder />
              </button>{' '}
              sneakers ·{' '}
              <button
                type="button"
                onClick={() => onOpenList('suede_gum')}
                className={NUMBER_LINK_CLASS}
              >
                <CountPlaceholder />
              </button>{' '}
              retailers
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={() => onOpenList('suede_gum')}
                className={NUMBER_LINK_CLASS}
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                {SUEDE_GUM_SUMMARY.count}
              </button>{' '}
              sneakers ·{' '}
              <button
                type="button"
                onClick={() => onOpenList('suede_gum')}
                className={NUMBER_LINK_CLASS}
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                {SUEDE_GUM_SUMMARY.retailers}
              </button>{' '}
              retailers
            </>
          )}
        </p>

        <button
          type="button"
          onClick={onApplySuedeGumFilter}
          className="cursor-pointer text-sm font-medium text-[var(--color-ink)] underline decoration-[var(--color-line-strong)] underline-offset-4 whitespace-nowrap shrink-0 transition-colors hover:text-[var(--color-forest)] hover:decoration-[var(--color-forest)] focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          Open suede + gum list
        </button>
      </div>
    </div>
  );
}
