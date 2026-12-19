# Student Management System

Working app only: Go API + React frontend.

## Local run

### 1. Postgres

```bash
createdb sms
psql -d sms -f backend/migrations/001_init.sql
```

### 2. Backend

```bash
cd backend
cp .env.example .env
# edit DB_* and JWT_SECRET if needed
go mod tidy
go run ./cmd/server
```

API: `http://localhost:8080/health`

### 3. Frontend

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

UI: `http://localhost:5173`

Use **localhost**, not `127.0.0.1` — CORS allows `http://localhost:5173`.

### 4. Test

1. Register a user  
2. Login  
3. Dashboard → Manage Students  
4. Add / edit / delete a student  

Backend tests:

```bash
cd backend && go test ./...
```

## Deploy (new Railway + Vercel)

See the instructor notes in chat, or:

1. Neon: create database, copy connection string  
2. Railway: new project from this repo, root `backend`, set `DATABASE_URL`, `JWT_SECRET`, `PORT`, `CORS_ORIGINS`  
3. Apply `backend/migrations/001_init.sql` on Neon  
4. Vercel: new project, root `frontend`, set `VITE_API_URL` to the Railway public URL  
5. Put the Vercel URL into Railway `CORS_ORIGINS` and redeploy the API
