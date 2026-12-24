import { useEffect, useMemo, useState } from 'react';
import { ChargeDetailView } from './components/ChargeDetailView';
import { EmptyStateView } from './components/EmptyStateView';
import { FilterBar } from './components/FilterBar';
import { HomeView } from './components/HomeView';
import { SneakerListView } from './components/SneakerListView';
import { TopBar } from './components/TopBar';
import { evaluateFilterState } from './data/marketData';
import type { FilterKey, ListScopeId, ScreenId } from './types/stridewise';

const STORAGE_KEY_PRICE = 'stridewise_target_price';
const STORAGE_KEY_FILTERS = 'stridewise_active_filters';

function loadInitialPrice(): number {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY_PRICE);
    if (!raw) return 90;
    const parsed = parseInt(raw, 10);
    return Number.isFinite(parsed) && parsed > 0 && parsed <= 999 ? parsed : 90;
  } catch {
    return 90;
  }
}

function loadInitialFilters(): FilterKey[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY_FILTERS);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as FilterKey[]) : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [screen, setScreen] = useState<ScreenId>('home');
  const [listScope, setListScope] = useState<ListScopeId>('suede_gum');
  const [targetPrice, setTargetPrice] = useState<number>(loadInitialPrice);
  const [activeFilters, setActiveFilters] = useState<FilterKey[]>(loadInitialFilters);
  const [searchQuery, setSearchQuery] = useState<string>('');

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY_PRICE, String(targetPrice));
    } catch {
      // Ignore storage errors
    }
  }, [targetPrice]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY_FILTERS, JSON.stringify(activeFilters));
    } catch {
      // Ignore storage errors
    }
  }, [activeFilters]);

  const evaluatedState = useMemo(
    () => evaluateFilterState(activeFilters),
    [activeFilters]
  );

  const handleToggleFilter = (key: FilterKey) => {
    setActiveFilters((prev) =>
      prev.includes(key) ? prev.filter((item) => item !== key) : [...prev, key]
    );
  };

  const handleRemoveFilter = (key: FilterKey) => {
    setActiveFilters((prev) => prev.filter((item) => item !== key));
  };

  const handleClearAll = () => {
    setActiveFilters([]);
    setSearchQuery('');
  };

  const handleOpenList = (scopeId: ListScopeId) => {
    setListScope(scopeId);
    setSearchQuery('');
    setScreen('list');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenSuedeGum = () => {
    setListScope('suede_gum');
    setSearchQuery('');
    setScreen('list');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (nextScreen: ScreenId) => {
    setScreen(nextScreen);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isBlockingEmptyState =
    evaluatedState.status === 'withheld_camouflage' ||
    evaluatedState.status === 'no_results';

  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-canvas)] text-[var(--color-ink)]">
      <TopBar
        activeScreen={screen}
        onNavigate={handleNavigate}
        onOpenSuedeGum={handleOpenSuedeGum}
      />

      <FilterBar
        activeFilters={activeFilters}
        evaluatedState={evaluatedState}
        onToggleFilter={handleToggleFilter}
        onRemoveFilter={handleRemoveFilter}
        onClearAll={handleClearAll}
      />

      <main className="flex-1">
        {isBlockingEmptyState ? (
          <EmptyStateView
            kind={
              evaluatedState.status === 'withheld_camouflage'
                ? 'withheld_camouflage'
                : 'no_results'
            }
            activeFilters={activeFilters}
            onClearAll={handleClearAll}
            onRemoveCamouflage={() => handleRemoveFilter('camouflage')}
            onBackHome={() => {
              handleNavigate('home');
            }}
          />
        ) : screen === 'home' ? (
          <HomeView
            targetPrice={targetPrice}
            onChangePrice={setTargetPrice}
            evaluatedState={evaluatedState}
            onOpenChargeDetail={() => handleNavigate('charge')}
            onOpenList={handleOpenList}
            onApplySuedeGumFilter={handleOpenSuedeGum}
          />
        ) : screen === 'charge' ? (
          <ChargeDetailView
            targetPrice={targetPrice}
            onChangePrice={setTargetPrice}
            evaluatedState={evaluatedState}
            onOpenList={handleOpenList}
            onBackHome={() => handleNavigate('home')}
          />
        ) : (
          <SneakerListView
            scopeId={listScope}
            activeFilters={activeFilters}
            evaluatedState={evaluatedState}
            searchQuery={searchQuery}
            onChangeSearch={setSearchQuery}
            onSelectScope={(next) => {
              setListScope(next);
              setSearchQuery('');
            }}
            onClearAllFilters={handleClearAll}
            onBackHome={() => handleNavigate('home')}
          />
        )}
      </main>

      {/* Quiet footer with quick links to every requested view/state */}
      <footer className="mt-auto border-t border-[var(--color-line)] bg-[var(--color-canvas)]">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-4 px-6 py-5 text-xs text-[var(--color-ink-muted)] lg:px-8">
          <span>Stridewise · UK Autumn sneaker catalogue</span>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <button
              type="button"
              onClick={() => {
                handleClearAll();
                handleNavigate('home');
              }}
              className="cursor-pointer transition-colors hover:text-[var(--color-ink)]"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => {
                handleClearAll();
                handleNavigate('charge');
              }}
              className="cursor-pointer transition-colors hover:text-[var(--color-ink)]"
            >
              Charge detail
            </button>
            <button
              type="button"
              onClick={() => {
                handleClearAll();
                handleOpenSuedeGum();
              }}
              className="cursor-pointer transition-colors hover:text-[var(--color-ink)]"
            >
              Suede + gum list
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveFilters(['on_sale', 'chunky_sole']);
                handleNavigate('home');
              }}
              className="cursor-pointer transition-colors hover:text-[var(--color-ink)]"
            >
              On sale + chunky sole
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveFilters(['flat_rubber_sole', 'chunky_sole']);
                handleNavigate('home');
              }}
              className="cursor-pointer transition-colors hover:text-[var(--color-ink)]"
            >
              No results
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveFilters(['camouflage']);
                handleNavigate('home');
              }}
              className="cursor-pointer transition-colors hover:text-[var(--color-ink)]"
            >
              Camouflage (withheld)
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
