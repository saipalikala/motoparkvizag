import { useState } from 'react';
import { SlidersHorizontal, X, ChevronDown, ChevronUp, Flame, Award, Sparkles, Check } from 'lucide-react';
import { formatINR } from '@/lib/format.js';
import PriceSlider from '@/components/ui/PriceSlider.jsx';
import ToggleSwitch from '@/components/ui/ToggleSwitch.jsx';
import styles from './FilterPanel.module.css';

const QUICK_FILTERS = [
  { id: 'trending', label: 'Trending', Icon: Flame },
  { id: 'featured', label: 'Best Seller', Icon: Award },
  { id: 'newArrival', label: 'New Arrival', Icon: Sparkles },
];

const isHexOrColor = (v) =>
  typeof v === 'string' &&
  (/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(v) || /^[a-z]+$/i.test(v));

function FilterGroup({ title, defaultOpen = true, children }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className={styles.section}>
      <button
        type="button"
        className={styles.groupHeader}
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
      >
        <span className={styles.groupTitle}>{title}</span>
        {open ? (
          <ChevronUp size={15} strokeWidth={2} aria-hidden="true" />
        ) : (
          <ChevronDown size={15} strokeWidth={2} aria-hidden="true" />
        )}
      </button>
      {open && <div className={styles.groupBody}>{children}</div>}
    </div>
  );
}

export default function FilterPanel({
  facets = { brands: [], sizes: [], colors: [], priceRange: { min: 0, max: 50000 } },
  selectedBrands = [],
  lockedBrand = null,
  toggleBrand,
  selectedSizes = [],
  toggleSize,
  selectedColors = [],
  toggleColor,
  urlCategory = '',
  clearUrlCategory,
  activeFlags = [],
  toggleFlag,
  inStockOnly = false,
  toggleInStock,
  draftMin,
  setDraftMin,
  draftMax,
  setDraftMax,
  applyPriceFilter,
  clearAll,
  activeFilterCount = 0,
  hasFilters = false,
  onClose,
  isMobile = false,
}) {
  const [showAllBrands, setShowAllBrands] = useState(false);

  const maxPriceRange = facets.priceRange?.max || 50000;
  const minPriceRange = facets.priceRange?.min || 0;
  const currentMin = draftMin !== '' ? Number(draftMin) : minPriceRange;
  const currentMax = draftMax !== '' ? Number(draftMax) : maxPriceRange;

  const handlePriceSliderChange = ({ min, max }) => {
    setDraftMin(String(min));
    setDraftMax(String(max));
  };

  const brandsList = facets.brands || [];
  const sizesList = facets.sizes || [];
  const colorsList = facets.colors || [];

  const visibleBrands = showAllBrands ? brandsList : brandsList.slice(0, 6);
  const hiddenBrandsCount = brandsList.length - 6;

  const handleMobileApply = () => {
    applyPriceFilter();
    if (isMobile) onClose?.();
  };

  return (
    <aside className={styles.panel} aria-label="Product filter panel">
      {isMobile && <div className={styles.dragHandle} aria-hidden="true" />}

      <div className={styles.toolbar}>
        <div className={styles.titleGroup}>
          <SlidersHorizontal size={16} className={styles.titleIcon} aria-hidden="true" />
          <h2 className={styles.title}>Filters</h2>
          {activeFilterCount > 0 && (
            <span className={styles.badgeCount} aria-label={`${activeFilterCount} filters active`}>
              {activeFilterCount}
            </span>
          )}
        </div>

        <div className={styles.toolbarActions}>
          {hasFilters && (
            <button type="button" className={styles.clearBtn} onClick={clearAll}>
              Reset
            </button>
          )}
          {onClose && isMobile && (
            <button
              type="button"
              className={styles.closeBtn}
              onClick={onClose}
              aria-label="Close filters"
            >
              <X size={16} strokeWidth={2} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Brand Checklist (matching reference Screen 2) */}
      {!lockedBrand && brandsList.length > 0 && (
        <FilterGroup title="Brand">
          <div className={styles.checkList} role="group" aria-label="Filter by brand">
            {visibleBrands.map((b) => {
              const active = selectedBrands.includes(b);
              return (
                <button
                  key={b}
                  type="button"
                  className={`${styles.checkRow} ${active ? styles.checkRowActive : ''}`}
                  onClick={() => toggleBrand(b)}
                  aria-pressed={active}
                >
                  <span className={`${styles.checkBox} ${active ? styles.checkBoxChecked : ''}`} aria-hidden="true">
                    {active && <Check size={11} strokeWidth={3} />}
                  </span>
                  <span className={styles.checkLabel}>{b}</span>
                </button>
              );
            })}
          </div>
          {brandsList.length > 6 && (
            <button
              type="button"
              className={styles.showMoreBtn}
              onClick={() => setShowAllBrands(!showAllBrands)}
            >
              {showAllBrands ? (
                <>Show less <ChevronUp size={13} strokeWidth={2} aria-hidden="true" /></>
              ) : (
                <>+ Show {hiddenBrandsCount} more <ChevronDown size={13} strokeWidth={2} aria-hidden="true" /></>
              )}
            </button>
          )}
        </FilterGroup>
      )}

      {/* Size Buttons */}
      {sizesList.length > 0 && (
        <FilterGroup title="Size">
          <div className={styles.sizeGrid} role="group" aria-label="Filter by size">
            {sizesList.map((s) => {
              const active = selectedSizes.includes(s);
              return (
                <button
                  key={s}
                  type="button"
                  className={`${styles.sizeBtn} ${active ? styles.sizeBtnActive : ''}`}
                  onClick={() => toggleSize?.(s)}
                  aria-pressed={active}
                >
                  {s}
                </button>
              );
            })}
          </div>
        </FilterGroup>
      )}

      {/* Color Swatches */}
      {colorsList.length > 0 && (
        <FilterGroup title="Color">
          <div className={styles.swatchGrid} role="group" aria-label="Filter by color">
            {colorsList.map((c) => {
              const active = selectedColors.includes(c);
              const colorValid = isHexOrColor(c);
              return (
                <button
                  key={c}
                  type="button"
                  className={`${styles.swatchBtn} ${active ? styles.swatchBtnActive : ''}`}
                  onClick={() => toggleColor?.(c)}
                  aria-label={`Color ${c}`}
                  aria-pressed={active}
                  title={c}
                >
                  <span
                    className={styles.swatchDot}
                    style={{ background: colorValid ? c : 'var(--bg-muted)' }}
                  />
                </button>
              );
            })}
          </div>
        </FilterGroup>
      )}

      {/* Price Range */}
      <FilterGroup title="Price">
        <div className={styles.priceHeroReadout}>
          {formatINR(currentMin)} – {formatINR(currentMax)}
        </div>
        <div className={styles.sliderContainer}>
          <PriceSlider
            min={minPriceRange}
            max={maxPriceRange}
            minVal={currentMin}
            maxVal={currentMax}
            onChange={handlePriceSliderChange}
          />
        </div>
        <form
          className={styles.priceInputs}
          onSubmit={(e) => {
            e.preventDefault();
            applyPriceFilter();
          }}
        >
          <input
            type="number"
            min={0}
            placeholder="Min ₹"
            value={draftMin}
            onChange={(e) => setDraftMin(e.target.value)}
            aria-label="Minimum price"
          />
          <span className={styles.priceDash} aria-hidden="true">–</span>
          <input
            type="number"
            min={0}
            placeholder="Max ₹"
            value={draftMax}
            onChange={(e) => setDraftMax(e.target.value)}
            aria-label="Maximum price"
          />
          <button type="submit" className={styles.priceGoBtn}>
            Go
          </button>
        </form>
      </FilterGroup>

      {/* Quick Curation */}
      <FilterGroup title="Curation">
        <div className={styles.curationGrid}>
          {QUICK_FILTERS.map(({ id, label, Icon }) => {
            const active = activeFlags.includes(id);
            return (
              <button
                key={id}
                type="button"
                className={`${styles.curationChip} ${active ? styles.curationChipActive : ''}`}
                onClick={() => toggleFlag(id)}
                aria-pressed={active}
              >
                <Icon size={13} strokeWidth={2} aria-hidden="true" />
                {label}
              </button>
            );
          })}
        </div>
      </FilterGroup>

      {/* Availability */}
      <FilterGroup title="Availability">
        <ToggleSwitch label="In Stock Only" checked={inStockOnly} onChange={toggleInStock} />
      </FilterGroup>

      {/* Active Tags Summary */}
      {hasFilters && (
        <div className={styles.activeSection}>
          <span className={styles.groupTitle}>Active Tags</span>
          <div className={styles.activeBar}>
            {urlCategory && (
              <button
                type="button"
                className={styles.activeChip}
                onClick={clearUrlCategory}
                title={`Remove ${urlCategory} filter`}
              >
                {urlCategory} <X size={11} strokeWidth={2.2} aria-hidden="true" />
              </button>
            )}
            {selectedBrands.map((b) => (
              <button
                key={`b-${b}`}
                type="button"
                className={styles.activeChip}
                onClick={() => toggleBrand(b)}
              >
                {b} <X size={11} strokeWidth={2.2} aria-hidden="true" />
              </button>
            ))}
            {selectedSizes.map((s) => (
              <button
                key={`s-${s}`}
                type="button"
                className={styles.activeChip}
                onClick={() => toggleSize?.(s)}
              >
                Size: {s} <X size={11} strokeWidth={2.2} aria-hidden="true" />
              </button>
            ))}
            {selectedColors.map((c) => (
              <button
                key={`c-${c}`}
                type="button"
                className={styles.activeChip}
                onClick={() => toggleColor?.(c)}
              >
                Color: {c} <X size={11} strokeWidth={2.2} aria-hidden="true" />
              </button>
            ))}
            {activeFlags.map((id) => {
              const q = QUICK_FILTERS.find((f) => f.id === id);
              return q ? (
                <button
                  key={`f-${id}`}
                  type="button"
                  className={styles.activeChip}
                  onClick={() => toggleFlag(id)}
                >
                  {q.label} <X size={11} strokeWidth={2.2} aria-hidden="true" />
                </button>
              ) : null;
            })}
            {inStockOnly && (
              <button type="button" className={styles.activeChip} onClick={toggleInStock}>
                In Stock <X size={11} strokeWidth={2.2} aria-hidden="true" />
              </button>
            )}
            {(draftMin !== '' || draftMax !== '') && (
              <button
                type="button"
                className={styles.activeChip}
                onClick={() => {
                  setDraftMin('');
                  setDraftMax('');
                  applyPriceFilter();
                }}
              >
                {formatINR(currentMin)}–{formatINR(currentMax)} <X size={11} strokeWidth={2.2} aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      )}

      {/* Mobile Bottom Sheet Footer */}
      {isMobile && (
        <div className={styles.controlDock}>
          {hasFilters && (
            <button type="button" className={styles.resetBtn} onClick={clearAll}>
              Clear All
            </button>
          )}
          <button type="button" className={styles.applyCta} onClick={handleMobileApply}>
            {activeFilterCount > 0 ? `Apply (${activeFilterCount})` : 'Show Results'}
          </button>
        </div>
      )}
    </aside>
  );
}
