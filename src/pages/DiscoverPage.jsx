// PAGE: DiscoverPage (PRIVATE)
// Shows the list of nearby events, with a distance filter and a category filter.
import { useState, useEffect } from "react";
import { events as allEvents } from "../data/events";
import useAuth from "../hooks/useAuth";
import useJoinedEvents from "../hooks/useJoinedEvents";
import EventCard from "../components/EventCard";

// The choices shown in the two dropdowns
const radiusOptions = [1, 2, 5, 10, 20, 50];
const categories = ["All", "Sports", "Coffee", "Gaming", "Food"];

function DiscoverPage() {
  const { user } = useAuth();
  const { isJoined } = useJoinedEvents();

  // STATE
  const [events, setEvents] = useState([]); // the events we have "loaded"
  const [loading, setLoading] = useState(true); // true while we wait for the events
  const [radius, setRadius] = useState(10); // selected distance in km
  const [category, setCategory] = useState("All"); // selected category

  // SIDE EFFECT: load the events once, when the page first appears.
  // We fake a slow server with setTimeout. Later, a real fetch() call will go here.
  useEffect(() => {
    const timer = setTimeout(() => {
      setEvents(allEvents);
      setLoading(false);
    }, 500);

    // Cleanup: cancel the timer if the user leaves the page before it finishes
    return () => clearTimeout(timer);
  }, []); // empty [] means "run only once"

  // Keep only the events that match both filters.
  // This is a normal variable, not state, because it is calculated from state.
  const visibleEvents = events.filter(
    (event) =>
      event.distanceKm <= radius &&
      (category === "All" || event.category === category)
  );

  return (
    <div>
      <h1>Hi {user.name}, here are plans near you</h1>

      <div className="filters">
        <label>
          Within{" "}
          {/* e.target.value is always text, so Number() turns "5" into 5 */}
          <select value={radius} onChange={(e) => setRadius(Number(e.target.value))}>
            {/* LISTS AND KEYS: map() turns each array item into JSX.
                "key" helps React tell the items apart. */}
            {radiusOptions.map((km) => (
              <option key={km} value={km}>
                {km} km
              </option>
            ))}
          </select>
        </label>

        <label>
          Category{" "}
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            {categories.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </select>
        </label>
      </div>

      {/* CONDITIONAL RENDERING: loading message, empty message, or the list */}
      {loading && <p>Loading events...</p>}

      {!loading && visibleEvents.length === 0 && (
        <p>No events found. Try a bigger distance.</p>
      )}

      <div className="grid">
        {visibleEvents.map((event) => (
          <EventCard key={event.id} event={event} joined={isJoined(event.id)} />
        ))}
      </div>
    </div>
  );
}

export default DiscoverPage;
