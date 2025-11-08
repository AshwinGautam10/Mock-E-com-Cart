# Mock E-com Fullstack (Frontend + Backend)

This project includes a frontend React app and a backend Express server.

## Structure
- /backend - Express server (port 5000)
- /frontend - React app (port 3000) with Tailwind CSS

## Quick start

Open two terminals.

### Backend
```
cd backend
npm install
npm start
```
Server runs at http://localhost:5000

### Frontend
```
cd frontend
npm install
npm start
```
App runs at http://localhost:3000 and proxies API requests to backend.

## Notes
- Product images are in `frontend/public/` as prod1.jpg, prod2.jpg, prod3.jpg.
- Cart is persisted to `backend/data/cart.json`.
- If you get errors installing tailwind, the frontend's package.json pins `tailwindcss` to 3.4.14 which is known available.
