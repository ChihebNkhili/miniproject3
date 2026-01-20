# Google OAuth Integration Fix

## Issues Addressed
- Prevented Google Sign-In from initializing on page load.
- Ensured origin/client ID alignment via `VITE_GOOGLE_CLIENT_ID`.
- Conditional `GoogleOAuthProvider` wrap based on env presence.

## Key Frontend Files
- `src/main.jsx` — wraps with `GoogleOAuthProvider` only if `VITE_GOOGLE_CLIENT_ID` is set; warns otherwise.
- `src/components/GoogleLoginButton.jsx` — lazy renders `GoogleLogin` only after user clicks “Continue with Google”.
- `src/context/AuthContext.jsx` — handles `login`, `register`, `googleLogin`, `logout`, role checks; persists auth.
- `src/pages/LoginPage.jsx` / `src/pages/RegisterPage.jsx` — use shared `GoogleLoginButton`.

## Flow
1. User clicks “Continue with Google”.
2. Button renders `GoogleLogin` (hidden), triggers Google popup.
3. `idToken` returned → POST to `/api/auth/google`.
4. Backend verifies token, returns JWT signed with `JWT_SECRET`.
5. JWT + user stored in localStorage; app navigates to dashboard.

## Env Setup
`mini-projet-front/.env`:
```
VITE_GOOGLE_CLIENT_ID=your-google-client-id.apps.googleusercontent.com
VITE_API_URL=http://localhost:3340/api
```

## Google Console
Add Authorized JS origins:
- `http://localhost:5173`
- Production domain(s)

## Testing Checklist
- No console errors on page load.
- Google popup only after button click.
- Successful login returns token and persists after reload.

## Security Notes
- Never expose `GOOGLE_CLIENT_SECRET` in frontend.
- Always verify `idToken` on backend.
- Use HTTPS in production; validate origins.

