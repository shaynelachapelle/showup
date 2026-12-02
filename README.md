# Showup!

Campus-wide events platform for McGill student organizations. COMP 307, Fall 2026.

## Layout

```
client/                  React + Vite
  index.html             HTML entry
  vite.config.js         Vite config, proxies /api in development
  src/main.jsx           React entry
  src/App.jsx            routes
  src/pages/             pages
  src/components/        shared components
  src/css/               CSS Modules
  src/api/client.js      API fetch wrapper
  src/auth/              login state
  src/helper-functions/  shared helpers
  src/assets/            images
  public/                static files
server/                  Express
  src/index.js           app entry, serves the built client
  src/db.js              MongoDB connection and indexes
  src/token.js           login cookie and JWT
  src/calendar.js        .ics files and Google Calendar links
  src/categories.js      category list
  src/seed.js            demo data
  src/routes/            auth, orgs, events, rsvps, calendar
  src/middleware/        requireAuth, errorHandler
```

## Setup

Needs Node 20.19+ or 22.12+ (required by Vite 8) and a local MongoDB: install
[MongoDB Community Server](https://www.mongodb.com/try/download/community) and leave it running.
We host our own MongoDB (no Atlas).

```bash
npm install
```

```bash
cp server/.env.example server/.env
```

Fill in demo data. It refuses to run on a database that already has data; add `-- --reset` to wipe and reseed. Log in as `demo@mail.mcgill.ca` with the `SEED_PASSWORD` from `server/.env`.

```bash
npm run seed -w server
```

Event dates count from the day you seed, and every day for the next 3 weeks has events. Event photos and club logos are placeholders from [Lorem Picsum](https://picsum.photos), so they need an internet connection.

Client (http://localhost:5173):

```bash
npm run dev -w client
```

Server (http://localhost:3000), in a second terminal:

```bash
npm start -w server
```

Production (Express serves the built client on :3000):

```bash
npm run build -w client
```

```bash
npm start -w server
```

## Deployment

https://fall2026-comp307-group07.cs.mcgill.ca (McGill VPN or campus network only).
The group server's `server/.env` must have `COOKIE_SECURE=true` and a private `SEED_PASSWORD`.

To deploy `main`:

1. Save the group SSH key as `~/.ssh/cs307-group07-key` (first time only, on macOS/Linux also run `chmod 400` on it).
2. Connect to the McGill VPN, then log in to the server:

   ```bash
   ssh -i ~/.ssh/cs307-group07-key cs307-user@fall2026-comp307-group07.cs.mcgill.ca
   ```

   Without the VPN, add `-J <cs-username>@mimi.cs.mcgill.ca` right after `ssh` to go through Mimi.

3. On the server, run:

   ```bash
   cd ~/showup && git pull --ff-only && npm ci && npm run build -w client && systemctl --user restart showup
   ```

4. Type `exit` to log out. The app keeps running.

- Check `/api/health` when the app is down, nginx serves a placeholder page.

## Conventions

- Every source file starts with `// Author: <name>`

## Features and owners

| #   | Feature                                                        | Owners                                                                 |
| --- | -------------------------------------------------------------- | ---------------------------------------------------------------------- |
| 1   | Accounts, login and route protection; landing page             | Shayne (auth API, cookies, route guard), Grace (login pages), Rachel (landing) |
| 2   | Organizations: create, edit, follow/unfollow, admin views      | Adam (API), Rachel (pages)                                             |
| 3   | Events: create, edit, cancel, delete; RSVP with capacity       | Adam (API), Rachel (Post Event), Grace (event and edit pages), Shayne (RSVP) |
| 4   | Home and My Events; calendar export (Google Calendar, .ics)    | Grace (pages), Shayne (calendar export)                                |
| 5   | Explore and search                                             | Grace (pages), Adam (search API)                                       |
| 6   | Demo data, deployment, navigation                              | Shayne                                                                 |

## Database

MongoDB, 5 collections. Arrows show which `ObjectId` fields point at which collection.

```mermaid
erDiagram
    users ||--o{ rsvps : "makes"
    events ||--o{ rsvps : "has"
    users ||--o{ follows : "follows"
    orgs ||--o{ follows : "followed by"
    orgs ||--o{ events : "hosts"
    users }o--o{ orgs : "admin of (orgs.admins)"
    users ||--o{ events : "created (events.createdBy)"

    users {
        ObjectId _id PK
        string name
        string email UK
        string passwordHash
        Date createdAt
    }
    orgs {
        ObjectId _id PK
        string name
        string slug UK
        string description
        string category
        string logoUrl
        object links
        ObjectId[] admins FK
        int followerCount
        Date createdAt
    }
    events {
        ObjectId _id PK
        ObjectId orgId FK
        string title
        string description
        string category
        Date start
        Date end
        object location
        int capacity
        int goingCount
        number cost
        string imageUrl
        string status
        ObjectId createdBy FK
        Date createdAt
    }
    follows {
        ObjectId _id PK
        ObjectId userId FK
        ObjectId orgId FK
        Date createdAt
    }
    rsvps {
        ObjectId _id PK
        ObjectId userId FK
        ObjectId eventId FK
        Date createdAt
    }
```

## API endpoints

All routes are under `/api`. Errors return `{ "error": "message" }` with 400, 401, 403, 404 or 409.

Access: **Public** needs no login, **Student** needs a logged-in user, **Org admin** must be an admin of that organization.

| Method | Endpoint                                                   | Does                                                 | Access    |
| ------ | ---------------------------------------------------------- | ---------------------------------------------------- | --------- |
| GET    | `/api/health`                                              | Server status check                                  | Public    |
| POST   | `/api/auth/register`                                       | Create an account and log in                         | Public    |
| POST   | `/api/auth/login`                                          | Log in (sets the login cookie)                       | Public    |
| POST   | `/api/auth/logout`                                         | Log out (clears the cookie)                          | Public    |
| GET    | `/api/auth/me`                                             | The logged-in user                                   | Student   |
| GET    | `/api/events?limit=` or `?page=&limit=`                    | Upcoming events I haven't RSVP'd to                  | Student   |
| GET    | `/api/events/category/:category?limit=` or `?page=&limit=` | Upcoming events in one category I haven't RSVP'd to  | Student   |
| GET    | `/api/events/search?q=&page=&limit=`                       | Search upcoming events by title                      | Student   |
| GET    | `/api/events/my-rsvps?limit=`                              | My upcoming RSVPs                                    | Student   |
| GET    | `/api/events/my-events?page=&limit=`                       | My upcoming RSVPs, paginated                         | Student   |
| GET    | `/api/events/my-orgs?limit=` or `?page=&limit=`            | Events from organizations I follow, plus my RSVPs    | Student   |
| GET    | `/api/events/:id`                                          | One event's details                                  | Student   |
| POST   | `/api/events/:id/rsvp`                                     | RSVP (checks capacity)                               | Student   |
| DELETE | `/api/events/:id/rsvp`                                     | Cancel my RSVP                                       | Student   |
| GET    | `/api/events/:id/calendar.ics`                             | Download the event as a calendar file                | Student   |
| GET    | `/api/events/:id/google-calendar`                          | Redirect to Google Calendar with the event filled in | Student   |
| GET    | `/api/calendar.ics`                                        | Download all my upcoming RSVPs as one calendar file  | Student   |
| POST   | `/api/events`                                              | Create an event                                      | Org admin |
| PATCH  | `/api/events/:id`                                          | Edit an event                                        | Org admin |
| POST   | `/api/events/:id/cancel`                                   | Cancel an event (keeps RSVPs)                        | Org admin |
| DELETE | `/api/events/:id`                                          | Delete an event with no RSVPs                        | Org admin |
| GET    | `/api/events/:id/attendees`                                | Names of students going                              | Org admin |
| GET    | `/api/orgs?limit=` or `?page=&limit=`                      | All organizations, A to Z                            | Student   |
| GET    | `/api/orgs/search?q=&page=&limit=`                         | Search organizations by name                         | Student   |
| GET    | `/api/orgs/my-organizations?limit=` or `?page=&limit=`     | Organizations I follow                               | Student   |
| GET    | `/api/orgs/administered`                                   | Organizations I'm an admin of                        | Student   |
| GET    | `/api/orgs/:id`                                            | One organization and its upcoming events             | Student   |
| POST   | `/api/orgs/:id/join`                                       | Follow an organization                               | Student   |
| DELETE | `/api/orgs/:id/join`                                       | Unfollow an organization                             | Student   |
| POST   | `/api/orgs`                                                | Create an organization (creator becomes admin)       | Student   |
| PATCH  | `/api/orgs/:id`                                            | Edit an organization                                 | Org admin |
| GET    | `/api/orgs/:id/members`                                    | Names of followers                                   | Org admin |
