// REUSABLE COMPONENT: EventCard
// Shows a short summary of one event. Used on the Discover and Profile pages.
// PROPS:
//   event  - one event object from data/events.js
//   joined - true if the logged-in user has joined this event
import { Link } from "react-router-dom";

function EventCard({ event, joined }) {
  return (
    // The whole card is a link to that event's detail page, e.g. /events/2
    <Link to={"/events/" + event.id} className="card event-card">
      <span className="tag">{event.category}</span>
      <h3>{event.title}</h3>
      <p>{event.date}</p>
      <p>
        {event.place} · {event.distanceKm} km away
      </p>

      {/* CONDITIONAL RENDERING: show a different line for each situation */}
      {joined ? (
        <p className="success">You are going</p>
      ) : event.spotsLeft > 0 ? (
        <p>{event.spotsLeft} spots left</p>
      ) : (
        <p className="error">Full</p>
      )}
    </Link>
  );
}

export default EventCard;
