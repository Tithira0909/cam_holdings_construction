# CAM Holdings (PVT) LTD Website

## Admin Dashboard & Backend Setup

This project includes a React frontend and an Express/Node.js backend with MySQL/SQLite support.

### Prerequisites

- Node.js (v18+)
- MySQL Server (optional, defaults to SQLite for development)

### Folder Structure

- `server/`: Backend API and Database logic.
- `src/`: Frontend React application.
  - `src/admin/`: Admin Dashboard components and pages.

### Backend Setup

1. Navigate to the `server` directory:
   ```bash
   cd server
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure Environment Variables:
   - Create a `.env` file in the `server` directory (or root).
   - Set `DB_DIALECT=mysql` to use MySQL (default is SQLite if not set or set to `sqlite`).
   - If using MySQL, set `DB_NAME`, `DB_USER`, `DB_PASSWORD`, `DB_HOST`.
   - Set `JWT_SECRET` for authentication.

4. Seed the Database:
   ```bash
   node scripts/seed.js
   ```
   This creates the Admin user (`admin@camholdings.com` / `password123`) and sample projects.

5. Start the Server:
   ```bash
   node server.js
   ```
   The API runs on port 5000.

### Frontend Setup

1. Navigate to the root directory.

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the Development Server:
   ```bash
   npm run dev
   ```
   The app runs on port 3000.

### Admin Access

- Go to `http://localhost:3000/admin/login`
- Login with:
  - Email: `admin@camholdings.com`
  - Password: `password123`

### Features

- **Authentication**: Secure admin login.
- **Dashboard**: Overview of project stats.
- **Projects Management**: CRUD operations for projects.
- **Image Gallery**: Upload and manage project images.
- **Public API**: Dynamic project listing on the main site.

### Deployment

- Ensure `VITE_API_URL` is set in the frontend build environment.
- Ensure backend `.env` is configured for production MySQL.
- Use a process manager like PM2 for the backend.
