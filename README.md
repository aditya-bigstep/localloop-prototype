# LocalLoop – Beginner React Prototype

A small frontend-only prototype of LocalLoop, built to learn the basics of JavaScript and React.

There is **no backend yet**. Users and events are hardcoded in files, and anything that needs saving (who is logged in, which events you joined) is stored in the browser's `localStorage`.

## How to run it

You need Node.js installed. Then, in this folder:

```bash
npm install     # downloads React and the other packages (only needed once)
npm run dev     # starts the app
```

Open the link shown in the terminal (usually http://localhost:5173).

**Demo logins**

| Username | Password |
|----------|----------|
| Aditya    | 1234     |
| khushi   | 1234     |

## What the app does

1. **Login page (public)** – type a username and password. They are checked against the hardcoded users.
2. **Discover page (private)** – shows a list of events. You can filter by distance and by category.
3. **Event detail page (private)** – click an event to see its details, then join or leave it.
4. **Profile page (private)** – shows your details and the events you have joined.

"Private" means that if you are not logged in and you open one of these pages, you are sent to the login page.

## Folder structure

```
localloop-prototype/
├── index.html              the single HTML page; React draws the app inside it
├── vite.config.js          settings for Vite (the tool that runs the app)
├── package.json            list of packages and the npm commands
└── src/
    ├── main.jsx            starting point: puts <App /> on the page
    ├── App.jsx             all the routes (which URL shows which page)
    ├── index.css           all the styling
    ├── data/
    │   ├── users.js        hardcoded users
    │   └── events.js       hardcoded events
    ├── context/
    │   └── AuthContext.jsx keeps the logged-in user in one shared place
    ├── hooks/
    │   ├── useAuth.js          shortcut to read the logged-in user
    │   ├── useLocalStorage.js  useState that also saves to the browser
    │   └── useJoinedEvents.js  the list of events the user joined
    ├── components/
    │   ├── Button.jsx          reusable button
    │   ├── InputField.jsx      reusable label + input
    │   ├── EventCard.jsx       reusable card for one event
    │   ├── Navbar.jsx          the top bar
    │   └── ProtectedRoute.jsx  blocks private pages when logged out
    └── pages/
        ├── LoginPage.jsx
        ├── DiscoverPage.jsx
        ├── EventDetailPage.jsx
        └── ProfilePage.jsx
```

A good order to read the files in: `main.jsx` → `App.jsx` → `AuthContext.jsx` → `LoginPage.jsx` → `DiscoverPage.jsx` → the rest.

## What each file does

### Starting files

- **`main.jsx`** – The first file that runs. It draws `<App />` inside the `root` div of `index.html`. It wraps the app in `BrowserRouter` (turns on routing) and `AuthProvider` (shares the logged-in user).
- **`App.jsx`** – Lists every route. `/login` is public. `/`, `/events/:id` and `/profile` are wrapped in `ProtectedRoute`, which makes them private.

### Data

- **`data/users.js`** – An array of two users with a username, password, name, bio and interests.
- **`data/events.js`** – An array of five events. Each has an `id`, title, category, distance, spots left and so on.

### State management

- **`context/AuthContext.jsx`** – Many components need to know who is logged in. Instead of passing `user` down as a prop through every component, we keep it in one place using React Context. It gives the whole app three things: `user`, `login()` and `logout()`.

### Custom hooks

A custom hook is just a function whose name starts with `use` and that uses other hooks inside. It lets us reuse logic the same way components let us reuse UI.

- **`useLocalStorage.js`** – Works like `useState`, but also saves the value to `localStorage`, so it survives a page refresh.
- **`useAuth.js`** – A one-line shortcut for reading the AuthContext.
- **`useJoinedEvents.js`** – Keeps the list of event ids the user joined, and gives us `isJoined()` and `toggleJoin()`. It is used by three pages, so the logic is written only once.

### Reusable components

- **`Button.jsx`** – One button used everywhere. Props control its text, style, click action and whether it is disabled.
- **`InputField.jsx`** – A label and an input together. Used twice in the login form.
- **`EventCard.jsx`** – A summary card for one event. Used on both the Discover and Profile pages.
- **`Navbar.jsx`** – The top bar. Shows the links and Logout button only when someone is logged in.
- **`ProtectedRoute.jsx`** – Checks if a user is logged in. If not, it redirects to `/login`. If yes, it shows the page.

### Pages

- **`LoginPage.jsx`** – A form with username and password. On submit it calls `login()`. If that fails it shows an error message.
- **`DiscoverPage.jsx`** – "Loads" the events (with a fake half-second delay), then shows the ones that match the selected distance and category.
- **`EventDetailPage.jsx`** – Reads the event id from the URL, finds that event and shows it with a Join / Leave button.
- **`ProfilePage.jsx`** – Shows the user's name, bio, interests and joined events.

## Where each React concept is used

| Concept | What it means | Where to see it |
|---|---|---|
| Components | Small functions that return a piece of UI | Every file in `components/` and `pages/` |
| JSX | HTML-like code written inside JavaScript | The `return (...)` of every component |
| Props | Data passed from a parent component to a child | `Button.jsx`, `InputField.jsx`, `EventCard.jsx` |
| State (`useState`) | Data that can change; changing it redraws the component | `LoginPage.jsx` (form fields, error), `DiscoverPage.jsx` (filters, loading) |
| Handling events | Running a function when the user does something | `handleSubmit` in `LoginPage.jsx`, `handleLogout` in `Navbar.jsx`, `onChange` on inputs and dropdowns |
| Conditional rendering | Showing different UI depending on a condition | Error message in `LoginPage.jsx`, loading/empty messages in `DiscoverPage.jsx`, spots text in `EventCard.jsx` |
| Lists and keys | Turning an array into UI with `map()` and a unique `key` | Event list and dropdown options in `DiscoverPage.jsx`, interests in `ProfilePage.jsx` |
| Side effects (`useEffect`) | Code that runs after the component is drawn | Fake loading in `DiscoverPage.jsx`, saving in `useLocalStorage.js` |
| Routing | Different URLs show different pages | `App.jsx`, `ProtectedRoute.jsx`, `useParams` in `EventDetailPage.jsx` |
| Custom hooks | Reusable logic | The `hooks/` folder |
| State management | Sharing state across the app | `context/AuthContext.jsx` |

## What is simplified (compared to the full blueprint)

- **Login is not secure.** Passwords are plain text in a file. This is only for learning; the real app will check passwords on a server.
- **No backend or database.** Events are a fixed array. The `useEffect` in `DiscoverPage.jsx` is where a real `fetch()` call will go later.
- **Distance is a fixed number** on each event, not calculated from a real location.
- **Joining does not change "spots left".** It only remembers, in your browser, that you joined.
- No sign-up, event creation, chat, reviews or admin features yet.

## Ideas for what to build next

1. A "Create event" page with a form (more practice with state and events).
2. Sorting events by distance or date.
3. Make "spots left" go down when you join.
4. Replace the hardcoded data with a small Node + Express API.
