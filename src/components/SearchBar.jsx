import { useEffect, useRef } from "react";
import { Search } from "lucide-react";
import DestinationInput from "./DestinationInput";
import DateRangePicker from "./DateRangePicker";
import GuestsPicker from "./GuestsPicker";

export default function SearchBar({
  data,
  activePopover,
  setActivePopover,
  destinationQuery,
  setDestinationQuery,
  selectedDestination,
  setSelectedDestination,
  dateRange,
  setDateRange,
  guests,
  setGuests,
  onSubmit,
}) {
  const barRef = useRef(null);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (barRef.current && !barRef.current.contains(event.target)) {
        setActivePopover(null);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, [setActivePopover]);

  return (
    <form
      ref={barRef}
      onSubmit={(e) => {
        e.preventDefault();
        setActivePopover(null);
        onSubmit();
      }}
      className="w-full rounded-3xl md:rounded-full bg-surface-card p-2.5 md:p-2 shadow-2xl ring-1 ring-black/5 flex flex-col md:flex-row md:items-center gap-2 md:gap-0 md:divide-x md:divide-slate-200"
    >
      <DestinationInput
        destinations={data.destinations}
        value={destinationQuery}
        selectedDestination={selectedDestination}
        onInputChange={(text) => {
          setDestinationQuery(text);
          if (
            selectedDestination &&
            text.trim().toLowerCase() !==
              selectedDestination.city.toLowerCase()
          ) {
            setSelectedDestination(null);
          }
        }}
        onSelectDestination={(item) => {
          setSelectedDestination(item);
          setDestinationQuery(item ? item.city : "");
        }}
        isOpen={activePopover === "destination"}
        onOpen={() => setActivePopover("destination")}
        onClose={() => setActivePopover(null)}
        labels={data.labels}
      />

      <DateRangePicker
        startDate={dateRange.startDate}
        endDate={dateRange.endDate}
        onChangeDates={setDateRange}
        labels={data.labels}
        isOpen={activePopover === "dates"}
        onToggle={() =>
          setActivePopover(activePopover === "dates" ? null : "dates")
        }
        onClose={() => setActivePopover(null)}
      />

      <GuestsPicker
        guests={guests}
        onChangeGuests={setGuests}
        rules={data.guestRules}
        labels={data.labels}
        isOpen={activePopover === "guests"}
        onToggle={() =>
          setActivePopover(activePopover === "guests" ? null : "guests")
        }
        onClose={() => setActivePopover(null)}
      />

      <div className="md:pl-2 shrink-0">
        <button
          type="submit"
          className="flex w-full md:w-auto items-center justify-center gap-2 rounded-2xl md:rounded-full bg-brand-primary px-6 py-3.5 text-sm font-semibold text-white shadow-md transition-colors hover:bg-brand-primary-hover cursor-pointer"
        >
          <Search className="h-4 w-4" />
          <span>{data.labels.searchButton}</span>
        </button>
      </div>
    </form>
  );
}