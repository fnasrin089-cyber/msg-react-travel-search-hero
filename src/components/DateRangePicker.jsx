import { useMemo, useState } from "react";
import { Calendar, ChevronLeft, ChevronRight, X } from "lucide-react";

function startOfDay(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function isSameDay(a, b) {
  if (!a || !b) return false;
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function formatShortDate(date) {
  if (!date) return "";
  return date.toLocaleDateString("en-US", {
    day: "numeric",
    month: "short",
  });
}

function formatMonthYear(year, monthIndex) {
  return new Date(year, monthIndex, 1).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });
}

function buildMonthGrid(year, monthIndex) {
  const firstDayOfMonth = new Date(year, monthIndex, 1).getDay();
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
  const cells = [];

  for (let i = 0; i < firstDayOfMonth; i += 1) {
    cells.push(null);
  }
  for (let day = 1; day <= daysInMonth; day += 1) {
    cells.push(new Date(year, monthIndex, day));
  }
  return cells;
}

export default function DateRangePicker({
  startDate,
  endDate,
  onChangeDates,
  labels,
  isOpen,
  onToggle,
  onClose,
}) {
  const today = useMemo(() => startOfDay(new Date()), []);
  const [baseMonthOffset, setBaseMonthOffset] = useState(0);
  const [hoverDate, setHoverDate] = useState(null);

  const primaryMonth = useMemo(
    () => new Date(today.getFullYear(), today.getMonth() + baseMonthOffset, 1),
    [today, baseMonthOffset]
  );

  const secondaryMonth = useMemo(
    () => new Date(primaryMonth.getFullYear(), primaryMonth.getMonth() + 1, 1),
    [primaryMonth]
  );

  const canGoPrev =
    primaryMonth.getFullYear() > today.getFullYear() ||
    (primaryMonth.getFullYear() === today.getFullYear() &&
      primaryMonth.getMonth() > today.getMonth());

  const handleDayClick = (day) => {
    if (!day || startOfDay(day) < today) return;
    const normalized = startOfDay(day);

    if (!startDate || (startDate && endDate)) {
      onChangeDates({ startDate: normalized, endDate: null });
      return;
    }

    if (normalized < startDate) {
      onChangeDates({ startDate: normalized, endDate: null });
    } else if (isSameDay(normalized, startDate)) {
      onChangeDates({ startDate: normalized, endDate: null });
    } else {
      onChangeDates({ startDate, endDate: normalized });
      setHoverDate(null);
    }
  };

  const activeEnd =
    endDate ||
    (startDate && hoverDate && startOfDay(hoverDate) > startDate
      ? startOfDay(hoverDate)
      : null);

  const renderMonth = (monthDate) => {
    const year = monthDate.getFullYear();
    const month = monthDate.getMonth();
    const cells = buildMonthGrid(year, month);

    return (
      <div className="w-full sm:w-72">
        <div className="mb-3 text-center text-sm font-semibold text-ink-main">
          {formatMonthYear(year, month)}
        </div>
        <div className="grid grid-cols-7 gap-y-1 text-center text-[11px] font-medium text-ink-muted mb-1.5">
          {labels.weekdays.map((wd) => (
            <div key={wd}>{wd}</div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-y-1 text-center">
          {cells.map((day, idx) => {
            if (!day) {
              return <div key={`empty-${idx}`} className="h-9" />;
            }

            const dayTime = startOfDay(day).getTime();
            const isPast = dayTime < today.getTime();
            const isStart = isSameDay(day, startDate);
            const isEnd = isSameDay(day, endDate);
            const isPreviewEnd = !endDate && isSameDay(day, activeEnd);

            const startTime = startDate ? startDate.getTime() : null;
            const activeEndTime = activeEnd ? activeEnd.getTime() : null;
            const inRange =
              startTime !== null &&
              activeEndTime !== null &&
              dayTime > startTime &&
              dayTime < activeEndTime;

            const isEndpoint = isStart || isEnd || isPreviewEnd;

            return (
              <div
                key={dayTime}
                className={`relative flex items-center justify-center h-9 ${
                  inRange ? "bg-teal-50" : ""
                } ${
                  isStart && activeEndTime && activeEndTime > dayTime
                    ? "rounded-l-full bg-teal-50"
                    : ""
                } ${
                  (isEnd || isPreviewEnd) && startTime && startTime < dayTime
                    ? "rounded-r-full bg-teal-50"
                    : ""
                }`}
              >
                <button
                  type="button"
                  disabled={isPast}
                  onMouseEnter={() => {
                    if (!isPast && startDate && !endDate) {
                      setHoverDate(day);
                    }
                  }}
                  onClick={() => handleDayClick(day)}
                  className={`flex h-9 w-9 items-center justify-center rounded-full text-xs font-medium transition-colors ${
                    isPast
                      ? "text-slate-300 line-through cursor-not-allowed"
                      : isEndpoint
                      ? "bg-brand-primary text-white font-semibold shadow-sm"
                      : isSameDay(day, today)
                      ? "border border-brand-primary/50 text-ink-main hover:bg-teal-50"
                      : "text-ink-main hover:bg-slate-100"
                  }`}
                >
                  {day.getDate()}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const renderCalendarBody = ({ showSecondMonth }) => (
    <div onMouseLeave={() => setHoverDate(null)}>
      <div className="flex items-center justify-between mb-3">
        <button
          type="button"
          disabled={!canGoPrev}
          onClick={() => setBaseMonthOffset((prev) => prev - 1)}
          aria-label="Previous month"
          className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 text-ink-main hover:bg-slate-100 disabled:opacity-30 disabled:pointer-events-none"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-3">
          {(startDate || endDate) && (
            <button
              type="button"
              onClick={() => {
                onChangeDates({ startDate: null, endDate: null });
                setHoverDate(null);
              }}
              className="text-xs font-medium text-ink-muted hover:text-ink-main underline"
            >
              {labels.clearButton}
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-brand-primary px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-brand-primary-hover"
          >
            {labels.applyButton}
          </button>
        </div>

        <button
          type="button"
          onClick={() => setBaseMonthOffset((prev) => prev + 1)}
          aria-label="Next month"
          className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 text-ink-main hover:bg-slate-100"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      <div className="flex flex-col md:flex-row gap-6 justify-center">
        {renderMonth(primaryMonth)}
        {showSecondMonth && (
          <div className="hidden md:block">{renderMonth(secondaryMonth)}</div>
        )}
      </div>
    </div>
  );

  const checkInText = startDate
    ? formatShortDate(startDate)
    : labels.datePlaceholder;
  const checkOutText = endDate
    ? formatShortDate(endDate)
    : labels.datePlaceholder;

  return (
    <div className="relative flex-[1.3] min-w-0">
      <div className="grid grid-cols-2 divide-x divide-slate-200">
        <button
          type="button"
          onClick={onToggle}
          className={`flex items-center gap-2.5 rounded-l-2xl px-4 py-3 text-left transition-colors ${
            isOpen ? "bg-slate-100/80" : "hover:bg-slate-50"
          }`}
        >
          <Calendar className="h-5 w-5 shrink-0 text-brand-primary" />
          <div className="min-w-0">
            <span className="block text-xs font-semibold text-ink-main">
              {labels.checkInLabel}
            </span>
            <span
              className={`block text-sm truncate ${
                startDate ? "text-ink-main" : "text-ink-muted"
              }`}
            >
              {checkInText}
            </span>
          </div>
        </button>

        <button
          type="button"
          onClick={onToggle}
          className={`flex items-center gap-2.5 rounded-r-2xl px-4 py-3 text-left transition-colors ${
            isOpen ? "bg-slate-100/80" : "hover:bg-slate-50"
          }`}
        >
          <div className="min-w-0">
            <span className="block text-xs font-semibold text-ink-main">
              {labels.checkOutLabel}
            </span>
            <span
              className={`block text-sm truncate ${
                endDate ? "text-ink-main" : "text-ink-muted"
              }`}
            >
              {checkOutText}
            </span>
          </div>
        </button>
      </div>

      {isOpen && (
        <>
          {/* Desktop 2-month popover */}
          <div className="hidden md:block absolute left-1/2 -translate-x-1/2 top-full z-30 mt-3 w-max rounded-2xl bg-surface-card p-5 shadow-xl ring-1 ring-slate-200/80">
            {renderCalendarBody({ showSecondMonth: true })}
          </div>

          {/* Mobile full-screen sheet (1 month) */}
          <div className="md:hidden fixed inset-0 z-50 flex flex-col bg-surface-card">
            <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3.5">
              <span className="text-base font-semibold text-ink-main">
                {labels.checkInLabel} – {labels.checkOutLabel}
              </span>
              <button
                type="button"
                onClick={onClose}
                className="rounded-full p-2 text-ink-muted hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4">
              {renderCalendarBody({ showSecondMonth: false })}
            </div>
          </div>
        </>
      )}
    </div>
  );
}