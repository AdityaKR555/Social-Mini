# Social Mini

**Live link:** `https://socialmini-eta.vercel.app/`

A mini social post app, built as the **3W Full Stack Internship Assignment (Task 1)**.

## Features
- Signup and login with email and password
- Create a post with text, image, or both
- Feed showing posts from all users
- Like and comment, with usernames saved
- Sort by latest, most liked, or most commented
- Light and dark mode
- Landing page, private feed page, and logout confirmation

## Tech Stack
- **Frontend:** React.js (Vite), plain CSS, React Icons
- **Backend:** Node.js, Express
- **Database:** MongoDB Atlas (two collections: `users`, `posts`)
- **Auth:** JWT and bcrypt
- **Hosting:** Vercel (frontend), Render (backend)

## Bonus Points Covered
- Clean, modern UI
- Responsive layout
- Pagination with a "Load more" button
- Reusable components
- Comments in the code

## Run Locally
```bash
# backend (copy .env.example to .env and fill it)
cd backend
npm install
npm run dev

# frontend (in a second terminal, copy .env.example to .env)
cd frontend
npm install
npm run dev
```