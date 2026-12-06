// PAGE: ProfilePage (PRIVATE)
// Shows the logged-in user's details and the events they have joined.
import { events } from "../data/events";
import useAuth from "../hooks/useAuth";
import useJoinedEvents from "../hooks/useJoinedEvents";
import EventCard from "../components/EventCard";

function ProfilePage() {
  const { user } = useAuth();
  const { joinedIds } = useJoinedEvents();

  // Keep only the events whose id is in the user's joined list
  const myEvents = events.filter((event) => joinedIds.includes(event.id));

  return (
    <div>
      <div className="card">
        <h1>{user.name}</h1>
        <p>@{user.username}</p>
        <p>{user.bio}</p>

        {/* LISTS AND KEYS: one tag for each interest */}
        <div>
          {user.interests.map((interest) => (
            <span key={interest} className="tag">
              {interest}
            </span>
          ))}
        </div>
      </div>

      <h2>My events</h2>

      {/* CONDITIONAL RENDERING: a message when the list is empty */}
      {myEvents.length === 0 && <p>You have not joined any events yet.</p>}

      <div className="grid">
        {myEvents.map((event) => (
          <EventCard key={event.id} event={event} joined={true} />
        ))}
      </div>
    </div>
  );
}

export default ProfilePage;
