## Intelligent University Club Management Platform

Full-stack MERN implementation that follows the provided PRD: secure authentication with enforced password policy, email verification, role-based access, event + partner management, forum with moderation, gamification badges, and real-time notifications powered by Socket.IO.

### Project Structure

```
mini-projet-back/   # Express + MongoDB API, Socket.IO server, services
mini-projet-front/  # React + Vite UI built with Material UI
docs/architecture.md
```

### Backend

1. Ensure your `.env` file in `mini-projet-back/` has these required keys:
   - `DATABASECLOUD` (MongoDB connection string)
   - `PORT` (server port, defaults to 3340)
   - `FRONTEND_URL` (frontend URL, e.g., http://localhost:5173)
   - `GOOGLE_CLIENT_SECRET` (required - secret key for JWT token signing, e.g., `GOOGLE_CLIENT_SECRET=your-secret-key-here`)
   - Email creds: `EMAIL_SERVICE`, `EMAIL_USER`, `EMAIL_PASS` (optional `EMAIL_FROM`)
2. Install deps & run:

```bash
cd mini-projet-back
npm install
npm run dev   # nodemon server.js
```

3. Seed demo data (admin/mod/member accounts, events, forum posts, badges):

```bash
npm run seed
```

### Frontend

```bash
cd mini-projet-front
npm install
npm run dev   # Vite dev server (defaults to http://localhost:5173)
```

Set `VITE_API_URL` / `VITE_SOCKET_URL` in a `.env` file if your backend isn’t on the default `http://localhost:3340`.

### Demo Accounts (after seeding)

| Role  | Email             | Password         |
|-------|-------------------|------------------|
| Admin | admin@club.io     | ClubStrong#2025  |
| Mod   | moderator@club.io | ClubStrong#2025  |
| Member| member@club.io    | ClubStrong#2025  |

Pending member: `pending@club.io` (needs email verification).

### Feature Highlights
- Strict password enforcement + email activation workflow
- JWT auth + role guards on every protected route
- Event CRUD & registration with real-time capacity broadcasts
- Partner showcase + admin management
- Forum topics/replies with moderator tools
- Notification center (persistent + Socket.IO push)
- Recommendation + badge services per PRD
- Material UI dashboard, forum, partners, admin console, etc.

