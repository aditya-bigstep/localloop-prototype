// PAGE: EventDetailPage (PRIVATE)
// Shows everything about one event and lets the user join or leave it.
import { useParams, Link } from "react-router-dom";
import { events } from "../data/events";
import useJoinedEvents from "../hooks/useJoinedEvents";
import Button from "../components/Button";

function EventDetailPage() {
  // useParams reads the ":id" part of the URL. For /events/2 the id is "2".
  const { id } = useParams();
  const { isJoined, toggleJoin } = useJoinedEvents();

  // The id from the URL is text, so Number() turns it into a number before comparing
  const event = events.find((e) => e.id === Number(id));

  // CONDITIONAL RENDERING: the URL has an id that does not exist
  if (!event) {
    return (
      <div>
        <p>Event not found.</p>
        <Link to="/">Back to Discover</Link>
      </div>
    );
  }

  const joined = isJoined(event.id);
  const isFull = event.spotsLeft === 0;

  return (
    <div className="card">
      <Link to="/">← Back to Discover</Link>

      <span className="tag">{event.category}</span>
      <h1>{event.title}</h1>
      <p>{event.description}</p>

      <ul className="details">
        <li>When: {event.date}</li>
        <li>
          Where: {event.place} ({event.distanceKm} km away)
        </li>
        <li>Host: {event.host}</li>
        <li>Cost per person: {event.cost}</li>
        <li>Spots left: {event.spotsLeft}</li>
      </ul>

      {joined && <p className="success">You are going to this event.</p>}

      {/* The button text changes with the situation.
          It is disabled when the event is full and the user has not joined. */}
      <Button
        variant={joined ? "secondary" : "primary"}
        onClick={() => toggleJoin(event.id)}
        disabled={isFull && !joined}
      >
        {joined ? "Leave event" : isFull ? "Event is full" : "Join event"}
      </Button>
    </div>
  );
}

export default EventDetailPage;
