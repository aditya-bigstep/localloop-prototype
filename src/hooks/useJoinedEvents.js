// CUSTOM HOOK: useJoinedEvents
// Keeps the list of event ids the logged-in user has joined.
// It is built on top of our other hooks (hooks can use other hooks).
import useAuth from "./useAuth";
import useLocalStorage from "./useLocalStorage";

function useJoinedEvents() {
  const { user } = useAuth();

  // Each user gets their own saved list, e.g. "localloop-joined-aman"
  const [joinedIds, setJoinedIds] = useLocalStorage(
    "localloop-joined-" + user.username,
    []
  );

  // Is this event already in the joined list?
  function isJoined(eventId) {
    return joinedIds.includes(eventId);
  }

  // Join if not joined, leave if already joined.
  // We always create a NEW array, because React state must not be changed directly.
  function toggleJoin(eventId) {
    if (isJoined(eventId)) {
      setJoinedIds(joinedIds.filter((id) => id !== eventId));
    } else {
      setJoinedIds([...joinedIds, eventId]);
    }
  }

  return { joinedIds, isJoined, toggleJoin };
}

export default useJoinedEvents;
