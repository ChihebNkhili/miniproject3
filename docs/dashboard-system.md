# Role-Based Dashboard System

## Overview
Smart dashboards per role: Admin, Moderator, Member.

## Structure
```
src/pages/
├── DashboardPage.jsx          # Chooses dashboard by role
└── dashboards/
    ├── AdminDashboard.jsx
    ├── ModeratorDashboard.jsx
    └── MemberDashboard.jsx
```

## Features

### Admin
- Member management: add/remove, role changes, verified status
- Analytics: member counts, events, pending approvals, moderators
- Pending moderator requests
- Event stats (RSVPs, attendance)

### Moderator
- Create/edit events (with templates)
- View own events, RSVPs/attendance counts
- Approve/reject RSVP requests (endpoint required)
- Quick templates: Workshop, Networking, Seminar

### Member
- Upcoming events, calendar view
- My RSVPs list
- Notifications bell
- Recent activity feed
- Stats: attended, upcoming, badges

## State & Data
- `AuthContext` for auth/role
- Axios via `services/api.js`
- Suggested enhancements: React Query or Zustand for server/cache state

## Required Backend Endpoints
- Admin/Moderator: existing event/user routes plus RSVP approve/reject (not yet implemented)
- Member (implemented):
  - `GET /api/events/me/rsvps`
  - `GET /api/users/me/activity`

## UX Patterns
- Cards for metrics
- Tabs for admin sections
- Chips for status/roles
- Loading/error states per fetch

## Future Enhancements
- Charts (Recharts/Chart.js)
- Bulk member ops & exports
- Attendance with QR codes
- Personalized recommendations

