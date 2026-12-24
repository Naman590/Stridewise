import { useState } from 'react';
import type { SneakerCardItem } from '../types/stridewise';

interface SneakerPhotoCardProps {
  item: SneakerCardItem;
  showSaleNote?: boolean;
}

export function SneakerPhotoCard({ item, showSaleNote }: SneakerPhotoCardProps) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <article className="flex flex-col overflow-hidden rounded-lg border border-[var(--color-line)] bg-[var(--color-surface)]">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--color-surface-muted)]">
        {!imageFailed ? (
          <img
            src={item.imageSrc}
            alt={`${item.name} stocked by ${item.retailer}`}
            referrerPolicy="no-referrer"
            onError={() => setImageFailed(true)}
            className="h-full w-full object-cover object-center transition-transform duration-200 hover:scale-[1.02]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 px-4 text-center">
            <svg
              viewBox="0 0 120 56"
              className="h-10 w-24 text-[var(--color-ink-muted)]/60"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 41h94c4 0 6-3 5-6-2-5-8-7-15-9l-22-9-13 9c-7 5-16 4-23-1L28 15c-5 7-11 16-16 20-2 2-2 6 0 6Z" />
              <path d="M11 45h98" />
              <path d="M62 24l10 6" />
              <path d="M70 19l9 6" />
            </svg>
            <span className="text-xs text-[var(--color-ink-muted)]">Photo placeholder</span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between gap-3 p-4">
        <div>
          <h3 className="text-[15px] font-medium leading-snug text-[var(--color-ink)]">
            {item.name}
          </h3>
          <p className="mt-1 text-xs text-[var(--color-ink-muted)]">
            {item.retailer}
            {showSaleNote && item.onSale ? ' · On sale' : ''}
          </p>
        </div>

        <div className="flex items-baseline justify-between border-t border-[var(--color-line)] pt-2.5">
          <span className="text-xs text-[var(--color-ink-muted)]">{item.photoLabel}</span>
          <span
            className="tabular-nums text-sm font-semibold text-[var(--color-ink)]"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            £{item.price}
          </span>
        </div>
      </div>
    </article>
  );
}
