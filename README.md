# WeLink Parking - Frontend

This is the **frontend** for the WeLink Cargo Parking Reservations system task.  
It is built with **Next.js** and **Tailwind CSS**, connecting to the provided backend mock:  
[WeLink-Cargo Parking Reservations Backend](https://github.com/WeLink-Cargo/parking-reservations-system-task.git)

---

## Features

- **Login Page** (mock)  
  - Sign in with demo credentials or backend users
  - Show/hide password feature
- **Dashboard**  
  - Shows parking zones in cards with stats (Total, Free, Occupied, Reserved)  
  - Real-time updates via WebSocket (`zone-update`)  
  - Tabs for Zones, Reports, Subscriptions, Tickets, Admin Updates  
  - Protected: redirects to login if not authenticated
- **Tickets Page**  
  - List of tickets  
  - Select a ticket to see details (GET `/api/v1/tickets/:id`)  
  - Check-in / Check-out available via POST endpoints
- **Reports Page**  
  - Parking report showing Free, Occupied, Reserved, Subscribers count
- **Subscriptions Page**  
  - Shows subscriptions in cards with user, cars, and check-ins  
  - Protected: Admin only
- **Admin Page**  
  - Display mock configuration and admin updates (`admin-update`)  
  - Protected: Admin only
- **WebSocket Integration**  
  - `useWebsocket.js` handles connection to backend WebSocket server (`ws://.../api/v1/ws`)  
  - Listens for `zone-update` and `admin-update` messages
- **Logout**  
  - Clears token and redirects to login

---

## Available Endpoints Used

- **Authentication**  
  - `POST /api/v1/auth/login`
- **Zones / Gates / Categories**  
  - `GET /api/v1/master/zones`  
  - `GET /api/v1/master/gates`  
  - `GET /api/v1/master/categories`
- **Tickets**  
  - `GET /api/v1/tickets/:id`  
  - `POST /api/v1/tickets/checkin`  
  - `POST /api/v1/tickets/checkout`
- **Subscriptions / Reports / Admin**  
  - `GET /api/v1/admin/subscriptions`  
  - `GET /api/v1/admin/reports/parking-state`  
  - `PUT /api/v1/admin/categories/:id` (update rates)  
  - `PUT /api/v1/admin/zones/:id/open` (open/close)  
  - `POST /api/v1/admin/rush-hours`  
  - `POST /api/v1/admin/vacations`

## How to run locally
1. Clone the backend mock and run it (the original task backend listens on port 3000).
2. Clone this frontend.
3. Install dependencies:
   ```bash
   npm install
   ```
4. Create a `.env.local` with:
   ```
   NEXT_PUBLIC_API_BASE=http://localhost:3000
   NEXT_PUBLIC_WS_BASE=ws://localhost:3000/api/v1/ws
   ```
5. Start dev server:
   ```bash
   npm run dev
   ```
6. Open http://localhost:3001

