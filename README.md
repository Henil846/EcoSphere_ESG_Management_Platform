# EcoSphere ESG Management Platform

Enterprise-grade ESG (Environmental, Social, and Governance) management platform built with React and Node.js.

## Tech Stack
- **Frontend:** React, Vite, Zustand, Tailwind CSS, Chart.js
- **Backend:** Node.js, Express, Sequelize, MySQL
- **Auth:** JWT (JSON Web Tokens) with HttpOnly cookies

---

## Local Development Workflow

### 1. Prerequisites
- Node.js (v18 or higher recommended)
- MySQL Server

### 2. Database Setup
Create a MySQL database named `odoo_solo` (or your preferred name):
```sql
CREATE DATABASE odoo_solo;
```

### 3. Backend Setup
```bash
cd Backend
npm install
```
Create a `.env` file in the `Backend` directory:
```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=odoo_solo

JWT_SECRET=your_super_secret_jwt_key
PORT=5000
ALLOWED_ORIGINS=http://localhost:5173
```
Start the backend server:
```bash
npm run dev
# or
node server.js
```

### 4. Frontend Setup
```bash
cd FrontEnd
npm install
```
Create a `.env` file in the `FrontEnd` directory (if different from default):
```env
VITE_API_URL=http://localhost:5000/api
```
Start the frontend development server:
```bash
npm run dev
```

---

## Production Deployment Workflow

### 1. Database (Railway / PlanetScale / Supabase MySQL)
- Provision a managed MySQL database.
- Obtain the connection credentials (Host, Port, User, Password, Database Name).

### 2. Backend Deployment (Railway / Render / Fly.io)
1. Connect your GitHub repository to your chosen platform.
2. Set the root directory for the service to `Backend`.
3. Set the start command to `node server.js`.
4. Configure the environment variables:
   - `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`
   - `JWT_SECRET`
   - `ALLOWED_ORIGINS` (Set this to your deployed frontend URL, e.g., `https://ecosphere.vercel.app`)
5. Deploy the backend service and obtain the live API URL (e.g., `https://ecosphere-api.up.railway.app`).

### 3. Frontend Deployment (Vercel / Netlify)
1. Connect your GitHub repository to Vercel/Netlify.
2. Set the root directory to `FrontEnd`.
3. The platform should automatically detect Vite (Build Command: `npm run build`, Output Directory: `dist`).
4. Configure the environment variable:
   - `VITE_API_URL` (Set this to your live backend API URL, e.g., `https://ecosphere-api.up.railway.app/api`)
5. Deploy the frontend.

---
*Note: This repository does not use GitHub Pages for deployment as it requires a running Node.js backend.*
