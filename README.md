Buyer dashboard frontend built with Next.js + shadcn/ui + React Query.

## Getting Started

Configure the API base URL (defaults to `http://localhost:8080`):

```bash
# optional
echo NEXT_PUBLIC_API_URL=http://localhost:8080 > .env.local
```

Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## App Routes

- `/login` (tabs for login/register)
- `/dashboard` (shows user name/role + “My Favourites” + like/unlike flow)

## Notes

- Auth uses the `/auth/login` JWT and stores it locally; favourites endpoints are called with the `Authorization: Bearer <token>` header.
- Type-safe forms validated with Zod on the frontend.
- `npm run build` may fail in restricted environments that block spawning build workers; `npm run lint` + `npx tsc --noEmit` are the recommended checks.

## Checks

```bash
npm run lint
npx tsc --noEmit
```
