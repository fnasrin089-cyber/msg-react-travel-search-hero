import { Minus, Plus, Users, X } from "lucide-react";

export default function GuestsPicker({
  guests,
  onChangeGuests,
  rules,
  labels,
  isOpen,
  onToggle,
  onClose,
}) {
  const { adults, children, rooms } = guests;
  const totalGuests = adults + children;

  const updateCount = (id, delta) => {
    if (id === "adults") {
      const nextAdults = Math.max(rules.minAdults, adults + delta);
      if (nextAdults + children > rules.maxTotalGuests) return;
      const maxAllowedChildren = nextAdults * rules.maxChildrenPerAdult;
      const nextChildren = Math.min(children, maxAllowedChildren);
      onChangeGuests({
        adults: nextAdults,
        children: nextChildren,
        rooms: Math.min(rooms, nextAdults),
      });
    } else if (id === "children") {
      const nextChildren = Math.max(0, children + delta);
      if (
        adults + nextChildren > rules.maxTotalGuests ||
        nextChildren > adults * rules.maxChildrenPerAdult
      ) {
        return;
      }
      onChangeGuests({ ...guests, children: nextChildren });
    } else if (id === "rooms") {
      const nextRooms = Math.max(1, Math.min(adults, rooms + delta));
      onChangeGuests({ ...guests, rooms: nextRooms });
    }
  };

  const canDecrement = (id) => {
    if (id === "adults") return adults > rules.minAdults;
    if (id === "children") return children > 0;
    return rooms > 1;
  };

  const canIncrement = (id) => {
    if (id === "adults") return totalGuests < rules.maxTotalGuests;
    if (id === "children") {
      return (
        totalGuests < rules.maxTotalGuests &&
        children < adults * rules.maxChildrenPerAdult
      );
    }
    return rooms < adults;
  };

  const summaryText = `${totalGuests} ${
    totalGuests === 1 ? "guest" : "guests"
  }, ${rooms} ${rooms === 1 ? "room" : "rooms"}`;

  const renderControls = () => (
    <div className="divide-y divide-slate-100">
      {rules.categories.map((cat) => (
        <div
          key={cat.id}
          className="flex items-center justify-between gap-4 py-3.5"
        >
          <div>
            <p className="text-sm font-medium text-ink-main">{cat.title}</p>
            <p className="text-xs text-ink-muted">{cat.subtitle}</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              disabled={!canDecrement(cat.id)}
              onClick={() => updateCount(cat.id, -1)}
              aria-label={`Decrease ${cat.title}`}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-300 text-ink-main transition-colors hover:border-brand-primary hover:text-brand-primary disabled:opacity-35 disabled:pointer-events-none"
            >
              <Minus className="h-3.5 w-3.5" />
            </button>
            <span className="w-5 text-center text-sm font-semibold text-ink-main">
              {guests[cat.id]}
            </span>
            <button
              type="button"
              disabled={!canIncrement(cat.id)}
              onClick={() => updateCount(cat.id, 1)}
              aria-label={`Increase ${cat.title}`}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-300 text-ink-main transition-colors hover:border-brand-primary hover:text-brand-primary disabled:opacity-35 disabled:pointer-events-none"
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="relative flex-1 min-w-0">
      <button
        type="button"
        onClick={onToggle}
        className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left transition-colors ${
          isOpen ? "bg-slate-100/80" : "hover:bg-slate-50"
        }`}
      >
        <Users className="h-5 w-5 shrink-0 text-brand-primary" />
        <div className="min-w-0">
          <span className="block text-xs font-semibold text-ink-main">
            {labels.guestsLabel}
          </span>
          <span className="block text-sm text-ink-main truncate">
            {summaryText}
          </span>
        </div>
      </button>

      {isOpen && (
        <>
          {/* Desktop popover */}
          <div className="hidden md:block absolute right-0 top-full z-30 mt-3 w-80 rounded-2xl bg-surface-card p-5 shadow-xl ring-1 ring-slate-200/80">
            {renderControls()}
            <div className="mt-3 flex justify-end border-t border-slate-100 pt-3">
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl bg-brand-primary px-4 py-1.5 text-xs font-semibold text-white hover:bg-brand-primary-hover"
              >
                {labels.applyButton}
              </button>
            </div>
          </div>

          {/* Mobile full-screen sheet */}
          <div className="md:hidden fixed inset-0 z-50 flex flex-col bg-surface-card">
            <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3.5">
              <span className="text-base font-semibold text-ink-main">
                {labels.guestsLabel}
              </span>
              <button
                type="button"
                onClick={onClose}
                className="rounded-full p-2 text-ink-muted hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-5 py-2">
              {renderControls()}
            </div>
            <div className="border-t border-slate-200 p-4">
              <button
                type="button"
                onClick={onClose}
                className="w-full rounded-xl bg-brand-primary py-3 text-sm font-semibold text-white hover:bg-brand-primary-hover"
              >
                {labels.applyButton}
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}