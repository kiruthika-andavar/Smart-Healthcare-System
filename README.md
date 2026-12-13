# SmartCare – Smart Healthcare Appointment & Medical Record Management

This project preserves the supplied React interface and includes a separate Express/MongoDB API backend.

## Requirements
- Node.js 18 or newer
- MongoDB Community running locally, or a MongoDB Atlas connection string

## Setup
1. Extract this ZIP and open the `Smart-Healthcare-System` folder in VS Code.
2. Open a terminal in the project folder and run `npm install`.
3. Open a second terminal and run `cd server` then `npm install`.
4. In the `server` folder, copy `.env.example` to `.env`.
5. Edit `server/.env`: set `MONGODB_URI`, and replace `JWT_SECRET` and `ADMIN_PASSWORD` with private values. Never share or commit `.env`.
6. Start MongoDB (or create a MongoDB Atlas database and use its connection string).
7. Terminal 1 (project root): `npm run dev`
8. Terminal 2 (project root): `npm run server`
9. Frontend: http://localhost:5173 | API health check: http://localhost:5000/api/health

## API routes
- `POST /api/auth/register` – patient/doctor registration
- `POST /api/auth/login` and `GET /api/auth/me`
- `GET /api/doctors`
- `POST /api/appointments`, `GET /api/appointments`, `PATCH /api/appointments/:id/status`
- `GET/POST /api/records`
- `GET/POST /api/prescriptions`, `PATCH /api/prescriptions/:id/status`
- `GET /api/patients` (doctor/admin)
- `GET /api/admin/doctors`, `PATCH /api/admin/doctors/:id/verify`, `GET /api/admin/overview`
- `POST /api/contact`

Protected endpoints require `Authorization: Bearer <JWT>`.

## Email
Email delivery is optional. Configure `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, and `MAIL_FROM` in `server/.env`. Without SMTP, the API logs that an email was not sent; it does not falsely report delivery.

## Important implementation notes
- The API uses MongoDB persistence, password hashing (bcrypt), JWT authentication, role checks, validation, duplicate-slot protection, Helmet, CORS and authentication rate limiting.
- The provided original frontend is retained as-is. It was originally a UI prototype with local sample state and demo role switching. The backend API is implemented separately; the remaining frontend actions must be connected to these endpoints before describing every screen as live/persisted.
- Google OAuth is not configured in this package. It requires a Google Cloud OAuth client ID/secret and callback setup.
- This is an educational project, not a production-ready system for real patient data. Before handling real medical records, add audited access controls, consent, secure file storage, backups, encryption/key management, retention policies and applicable legal/privacy compliance. Do not use the included sample patient data as real records.
