## Intelligent University Club Management Platform – Architecture

### Overview
- **Stack**: MongoDB, Express, Node.js, React + Vite, Socket.IO.
- **Services**: Single Express app exposing REST + WebSocket, React SPA consuming APIs.
- **Security**: JWT auth with refresh-less short tokens, role guard middleware, strict password policy, email verification via token.

### Backend Structure
- `server.js`: boots Express, HTTP server, Socket.IO, wires routes, error handling.
- `config/`: `db.js` (mongoose connect), `mailer.js` (nodemailer transport), `socket.js` (socket utils).
- `models/`: `User`, `Event`, `Partner`, `ForumPost`, `Notification`, `Badge`, `RegistrationToken`.
- `routes/`: grouped by domain (auth, users, events, partners, forum, notifications, badges).
- `controllers/`: business logic separated per domain.
- `services/`: `recommendationService.js`, `badgeService.js`, `notificationService.js`.
- `middleware/`: `auth.js` (JWT + roles), `passwordPolicy.js`, `validateRequest.js`, `errorHandler.js`.

### Data Models (MongoDB)
| Collection | Key Fields |
|------------|------------|
| `users` | `firstName`, `lastName`, `email`, `password`, `role` (`admin|moderator|member`), `verified`, `department`, `interests` (tags), `badges` (ObjectId[]), `stats` (`eventsAttended`, `postsCreated`), `profileImage`, `about`, `verificationToken`, `verificationTokenExpires`, `resetToken`, timestamps. |
| `events` | `title`, `description`, `date`, `location`, `tags`, `capacity`, `attendees` (user refs), `createdBy`, `image`, `status`. |
| `partners` | `name`, `description`, `logoUrl`, `website`, `contact`. |
| `forum_posts` | `title`, `body`, `author`, `tags`, `parentPost` (null for topics), `replies` (virtual), `status`. |
| `notifications` | `user`, `message`, `type`, `payload`, `isRead`, `createdAt`. |
| `badges` | `code`, `label`, `description`, `icon`, `criteria` (minEvents, minPosts). |

### Core API Surface
**Auth** (`/api/auth`):
- `POST /register` – enforced password policy, creates user, sends email verification.
- `POST /verify/:token` – activates account.
- `POST /login` – JWT issuance (role embedded).
- `POST /forgot-password`, `POST /reset-password/:token`.

**Users** (`/api/users`):
- `GET /me` – profile.
- `PUT /me` – update profile & interests.
- `GET /` – admin-only list.
- `PATCH /:id/role` – admin assign role.

**Events** (`/api/events`):
- CRUD endpoints (admin create/update/delete).
- `POST /:id/register` – member registration with capacity check, emits `event:registrationUpdated`.
- `GET /recommendations` – content-based suggestions via `recommendationService`.

**Partners** (`/api/partners`) – admin CRUD, public listing.

**Forum** (`/api/forum`):
- `POST /topics`, `POST /topics/:id/replies`, `DELETE /posts/:id`, `PATCH /posts/:id/status`.
- Moderator/Admin enforcement.

**Notifications** (`/api/notifications`):
- `GET /` (user inbox), `POST /broadcast` (admin), `PATCH /:id/read`.

### Real-Time Channels (Socket.IO)
- `notifications:new` – targeted or broadcast messages stored in `notifications` collection before emit.
- `events:registrationUpdated` – payload includes eventId, capacity, attendee count.
- `forum:newReply` – notify topic author + participants.
- Connections authenticated via JWT token handshake.

### Business Logic Modules
- `recommendationService`: compare user `interests` and `events.tags` using cosine similarity over tag vectors; fallback to upcoming events.
- `badgeService`: rules (e.g., `ACTIVE_MEMBER` after 3 events, `FORUM_CONTRIBUTOR` after 5 posts); invoked on relevant actions, attaches badge IDs to user.
- `notificationService`: persists notifications then emits via Socket.IO adapter.

### Frontend Structure
- `src/`
  - `main.jsx` – sets up Router, MUI theme, `AuthProvider`, `SocketProvider`.
  - `components/` – shared UI (Navigation, EventCard, PartnerCard, NotificationDrawer, ForumComposer, BadgeChip).
  - `pages/` – `Landing`, `Login`, `Register`, `Dashboard`, `Events`, `EventDetail`, `Partners`, `Forum`, `AdminPanel`.
  - `context/` – `AuthContext`, `NotificationContext`.
  - `hooks/` – `useAuth`, `useSocket`, `useRecommendations`.
  - `services/api.js` – axios instance with JWT interceptor.
  - `theme/` – Material UI custom palette + typography.

### Seed Strategy
- `seed.js` script populates: 1 admin, 1 moderator, 2 members (1 unverified), 3 events w/ tags, 5 topics + 10 replies, baseline partners, badges catalog.
- Run via `npm run seed`.

### Testing & Ops
- Unit tests for services (`recommendation`, `badge`).
- Integration smoke tests for critical routes using `supertest`.
- `.env.example` documents required vars (`PORT`, `MONGO_URI`, `GOOGLE_CLIENT_SECRET`, `EMAIL_*`).
- No Docker per PRD; instructions for running `npm run dev` (frontend) + `npm start` (backend) separately.

