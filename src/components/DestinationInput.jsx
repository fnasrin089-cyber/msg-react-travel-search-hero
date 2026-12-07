import { useEffect, useMemo, useRef, useState } from "react";
import { MapPin, X } from "lucide-react";

function HighlightMatch({ text, query }) {
  if (!query.trim()) return <span>{text}</span>;
  const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const parts = text.split(new RegExp(`(${escaped})`, "gi"));

  return (
    <span>
      {parts.map((part, index) =>
        part.toLowerCase() === query.trim().toLowerCase() ? (
          <mark
            key={index}
            className="bg-brand-accent/25 text-ink-main font-semibold rounded px-0.5"
          >
            {part}
          </mark>
        ) : (
          <span key={index}>{part}</span>
        )
      )}
    </span>
  );
}

export default function DestinationInput({
  destinations,
  value,
  selectedDestination,
  onInputChange,
  onSelectDestination,
  isOpen,
  onOpen,
  onClose,
  labels,
}) {
  const [highlightedIndex, setHighlightedIndex] = useState(0);
  const inputRef = useRef(null);

  const filtered = useMemo(() => {
    const q = value.trim().toLowerCase();
    if (!q) return destinations;
    return destinations.filter(
      (item) =>
        item.city.toLowerCase().includes(q) ||
        item.state.toLowerCase().includes(q) ||
        item.type.toLowerCase().includes(q)
    );
  }, [destinations, value]);

  useEffect(() => {
    setHighlightedIndex(0);
  }, [value, isOpen]);

  const handleKeyDown = (e) => {
    if (!isOpen && (e.key === "ArrowDown" || e.key === "Enter")) {
      e.preventDefault();
      onOpen();
      return;
    }
    if (!isOpen) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setHighlightedIndex((prev) =>
        filtered.length ? (prev + 1) % filtered.length : 0
      );
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlightedIndex((prev) =>
        filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
      );
    } else if (e.key === "Enter" && filtered[highlightedIndex]) {
      e.preventDefault();
      onSelectDestination(filtered[highlightedIndex]);
      onClose();
    } else if (e.key === "Escape") {
      e.preventDefault();
      onClose();
    }
  };

  const renderList = () => (
    <ul role="listbox" className="divide-y divide-slate-100">
      {filtered.length === 0 ? (
        <li className="px-4 py-6 text-sm text-ink-muted text-center">
          {labels.noResultsText}
        </li>
      ) : (
        filtered.map((item, idx) => {
          const isHighlighted = idx === highlightedIndex;
          const isSelected = selectedDestination?.id === item.id;
          return (
            <li
              key={item.id}
              role="option"
              aria-selected={isSelected}
              onMouseEnter={() => setHighlightedIndex(idx)}
              onClick={() => {
                onSelectDestination(item);
                onClose();
              }}
              className={`flex items-center justify-between gap-3 px-4 py-3 cursor-pointer transition-colors ${
                isHighlighted ? "bg-teal-50/80" : "hover:bg-slate-50"
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-brand-primary">
                  <MapPin className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-ink-main truncate">
                    <HighlightMatch text={item.city} query={value} />
                  </p>
                  <p className="text-xs text-ink-muted truncate">
                    <HighlightMatch text={item.state} query={value} />
                  </p>
                </div>
              </div>
              <span className="shrink-0 rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-ink-muted">
                <HighlightMatch text={item.type} query={value} />
              </span>
            </li>
          );
        })
      )}
    </ul>
  );

  return (
    <div className="relative flex-1 min-w-0">
      <div
        onClick={() => {
          onOpen();
          inputRef.current?.focus();
        }}
        className={`flex items-center gap-3 rounded-2xl px-4 py-3 cursor-text transition-colors ${
          isOpen ? "bg-slate-100/80" : "hover:bg-slate-50"
        }`}
      >
        <MapPin className="h-5 w-5 shrink-0 text-brand-primary" />
        <div className="flex-1 min-w-0">
          <label
            htmlFor="destination-search-input"
            className="block text-xs font-semibold text-ink-main"
          >
            {labels.destinationLabel}
          </label>
          <input
            id="destination-search-input"
            ref={inputRef}
            type="text"
            autoComplete="off"
            value={value}
            placeholder={labels.destinationPlaceholder}
            onFocus={onOpen}
            onChange={(e) => {
              onInputChange(e.target.value);
              if (!isOpen) onOpen();
            }}
            onKeyDown={handleKeyDown}
            className="w-full bg-transparent text-sm text-ink-main placeholder:text-ink-muted focus:outline-none truncate"
          />
        </div>
        {value && (
          <button
            type="button"
            aria-label={labels.clearButton}
            onClick={(e) => {
              e.stopPropagation();
              onInputChange("");
              onSelectDestination(null);
              inputRef.current?.focus();
            }}
            className="rounded-full p-1 text-ink-muted hover:bg-slate-200/70 hover:text-ink-main"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {isOpen && (
        <>
          {/* Desktop dropdown */}
          <div className="hidden md:block absolute left-0 top-full z-30 mt-3 w-96 max-h-80 overflow-y-auto rounded-2xl bg-surface-card shadow-xl ring-1 ring-slate-200/80">
            {renderList()}
          </div>

          {/* Mobile full-screen sheet */}
          <div className="md:hidden fixed inset-0 z-50 flex flex-col bg-surface-card">
            <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3.5">
              <span className="text-base font-semibold text-ink-main">
                {labels.destinationLabel}
              </span>
              <button
                type="button"
                onClick={onClose}
                className="rounded-full p-2 text-ink-muted hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="border-b border-slate-100 px-4 py-3">
              <div className="flex items-center gap-2 rounded-xl bg-slate-100 px-3 py-2.5">
                <MapPin className="h-4 w-4 text-brand-primary shrink-0" />
                <input
                  type="text"
                  autoFocus
                  value={value}
                  placeholder={labels.destinationPlaceholder}
                  onChange={(e) => onInputChange(e.target.value)}
                  onKeyDown={handleKeyDown}
                  className="w-full bg-transparent text-sm text-ink-main placeholder:text-ink-muted focus:outline-none"
                />
              </div>
            </div>
            <div className="flex-1 overflow-y-auto">{renderList()}</div>
          </div>
        </>
      )}
    </div>
  );
}