export const travelSearchHeroData = {
  hero: {
    eyebrow: "Curated Getaways",
    headline: "Find your next memorable stay",
    subheadline:
      "Search handpicked destinations, pick flexible dates, and customize rooms for your trip.",
    backgroundImage:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1920&q=80",
    backgroundAlt: "Sunlit tropical coastline and calm turquoise water",
  },
  labels: {
    destinationLabel: "Where to",
    destinationPlaceholder: "Search city, state, or vibe",
    checkInLabel: "Check-in",
    checkOutLabel: "Check-out",
    datePlaceholder: "Add dates",
    guestsLabel: "Guests & rooms",
    guestsPlaceholder: "Add guests",
    searchButton: "Search",
    clearButton: "Clear",
    applyButton: "Done",
    noResultsText: "No matching destinations found. Try another search.",
    weekdays: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
  },
  guestRules: {
    minAdults: 1,
    maxTotalGuests: 10,
    maxChildrenPerAdult: 3,
    defaultAdults: 2,
    defaultChildren: 0,
    defaultRooms: 1,
    categories: [
      {
        id: "adults",
        title: "Adults",
        subtitle: "Ages 13 or above",
      },
      {
        id: "children",
        title: "Children",
        subtitle: "Ages 2–12",
      },
      {
        id: "rooms",
        title: "Rooms",
        subtitle: "Number of rooms needed",
      },
    ],
  },
  validation: {
    missingDestination: "Please select a destination to continue.",
    missingDates: "Please choose both check-in and check-out dates.",
    invalidGuests: "Please select at least 1 adult.",
  },
  destinations: [
    { id: "goa-beach", city: "Goa", state: "Goa", type: "Beach" },
    { id: "manali-mountain", city: "Manali", state: "Himachal Pradesh", type: "Mountain" },
    { id: "udaipur-heritage", city: "Udaipur", state: "Rajasthan", type: "Heritage" },
    { id: "munnar-hill", city: "Munnar", state: "Kerala", type: "Hill Station" },
    { id: "jaipur-heritage", city: "Jaipur", state: "Rajasthan", type: "Heritage" },
    { id: "rishikesh-adventure", city: "Rishikesh", state: "Uttarakhand", type: "Adventure" },
    { id: "alleppey-backwaters", city: "Alleppey", state: "Kerala", type: "Backwaters" },
    { id: "varanasi-spiritual", city: "Varanasi", state: "Uttar Pradesh", type: "Spiritual" },
    { id: "darjeeling-tea", city: "Darjeeling", state: "West Bengal", type: "Hill Station" },
    { id: "gokarna-beach", city: "Gokarna", state: "Karnataka", type: "Beach" },
  ],
};