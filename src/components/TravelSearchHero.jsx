import { useState } from "react";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import { travelSearchHeroData } from "../data/travelSearchHeroData";
import SearchBar from "./SearchBar";

function formatRangeLabel(startDate, endDate) {
  const startDay = startDate.getDate();
  const endDay = endDate.getDate();
  const startMonth = startDate.toLocaleDateString("en-US", { month: "short" });
  const endMonth = endDate.toLocaleDateString("en-US", { month: "short" });

  if (startMonth === endMonth) {
    return `${startDay}–${endDay} ${startMonth}`;
  }
  return `${startDay} ${startMonth} – ${endDay} ${endMonth}`;
}

function calculateNights(startDate, endDate) {
  const msPerDay = 1000 * 60 * 60 * 24;
  const diff = Math.round((endDate - startDate) / msPerDay);
  return Math.max(1, diff);
}

export default function TravelSearchHero() {
  const data = travelSearchHeroData;

  const [activePopover, setActivePopover] = useState(null);
  const [destinationQuery, setDestinationQuery] = useState("");
  const [selectedDestination, setSelectedDestination] = useState(null);
  const [dateRange, setDateRange] = useState({
    startDate: null,
    endDate: null,
  });
  const [guests, setGuests] = useState({
    adults: data.guestRules.defaultAdults,
    children: data.guestRules.defaultChildren,
    rooms: data.guestRules.defaultRooms,
  });
  const [errorMessage, setErrorMessage] = useState("");
  const [summaryData, setSummaryData] = useState(null);

  const handleSearchSubmit = () => {
    setErrorMessage("");

    const matchedDestination =
      selectedDestination ||
      data.destinations.find(
        (item) =>
          item.city.toLowerCase() === destinationQuery.trim().toLowerCase()
      );

    if (!matchedDestination) {
      setSummaryData(null);
      setErrorMessage(data.validation.missingDestination);
      return;
    }

    if (!dateRange.startDate || !dateRange.endDate) {
      setSummaryData(null);
      setErrorMessage(data.validation.missingDates);
      return;
    }

    if (guests.adults < data.guestRules.minAdults) {
      setSummaryData(null);
      setErrorMessage(data.validation.invalidGuests);
      return;
    }

    const nights = calculateNights(dateRange.startDate, dateRange.endDate);
    const rangeText = formatRangeLabel(dateRange.startDate, dateRange.endDate);
    const adultsText = `${guests.adults} ${
      guests.adults === 1 ? "adult" : "adults"
    }`;
    const childrenText =
      guests.children > 0
        ? `, ${guests.children} ${guests.children === 1 ? "child" : "children"}`
        : "";
    const roomsText = `${guests.rooms} ${
      guests.rooms === 1 ? "room" : "rooms"
    }`;
    const nightsText = `${nights} ${nights === 1 ? "night" : "nights"}`;

    const formattedSummary = `${matchedDestination.city} · ${rangeText} · ${adultsText}${childrenText}, ${roomsText} · ${nightsText}`;

    setSummaryData({
      text: formattedSummary,
      meta: `${matchedDestination.state} · ${matchedDestination.type}`,
    });
  };

  return (
    <section className="relative min-h-screen w-full flex flex-col justify-center overflow-x-clip">
      {/* Background landscape image & gradient overlay */}
      <img
        src={data.hero.backgroundImage}
        alt={data.hero.backgroundAlt}
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/60 via-slate-950/45 to-slate-950/70" />

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-8 text-white">
          <span className="inline-block rounded-full bg-white/15 backdrop-blur-sm px-3.5 py-1 text-xs font-medium tracking-wide text-amber-200 ring-1 ring-white/25 mb-4">
            {data.hero.eyebrow}
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-tight mb-3">
            {data.hero.headline}
          </h1>
          <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
            {data.hero.subheadline}
          </p>
        </div>

        <SearchBar
          data={data}
          activePopover={activePopover}
          setActivePopover={setActivePopover}
          destinationQuery={destinationQuery}
          setDestinationQuery={setDestinationQuery}
          selectedDestination={selectedDestination}
          setSelectedDestination={setSelectedDestination}
          dateRange={dateRange}
          setDateRange={setDateRange}
          guests={guests}
          setGuests={setGuests}
          onSubmit={handleSearchSubmit}
        />

        {/* Validation error message */}
        {errorMessage && (
          <div
            role="alert"
            className="mt-4 flex items-center gap-2.5 rounded-2xl bg-red-50/95 px-4 py-3 text-sm font-medium text-red-800 shadow-lg ring-1 ring-red-200"
          >
            <AlertCircle className="h-4 w-4 shrink-0 text-red-600" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Search summary card */}
        {summaryData && (
          <div className="mt-5 rounded-2xl bg-surface-card/95 backdrop-blur-md p-4 sm:p-5 shadow-xl ring-1 ring-white/40 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <div className="flex items-start sm:items-center gap-3">
              <CheckCircle2 className="h-5 w-5 shrink-0 text-brand-primary mt-0.5 sm:mt-0" />
              <div>
                <p className="text-sm sm:text-base font-semibold text-ink-main">
                  {summaryData.text}
                </p>
                <p className="text-xs text-ink-muted">{summaryData.meta}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}