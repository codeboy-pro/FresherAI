# 🚀 FresherAI — Multi-Agent AI Interview Platform

<p align="center">
  <b>Practice Smarter. Interview Better. Get Hired Faster.</b>
</p>

<p align="center">
  An AI-powered interview preparation platform designed to help freshers build confidence, improve their resumes, and prepare for real-world technical interviews.
</p>

---

## 🌟 About the Project

**FresherAI** is a MERN-stack, multi-agent AI interview platform currently under active development. It aims to help students and freshers prepare for interviews through specialized AI agents that analyze resumes, conduct mock interviews, evaluate responses, and provide structured feedback.

The platform follows a **microservices-based architecture**, keeping different responsibilities isolated so that individual services can evolve independently.

## ✨ Current Progress

The project foundation currently includes:

### 🔐 Authentication & User Management

- [x] API Gateway with request forwarding to independent backend services.
- [x] Dedicated Authentication Service built with Express.js.
- [x] Firebase Admin SDK integration for Google/Firebase ID token verification.
- [x] MongoDB + Mongoose user persistence, including Firebase UID, profile information, interview-coin balance, and timestamps.
- [x] Authentication APIs: `POST /login` and `GET /logout`.
- [x] Redis-backed sessions with a seven-day expiry.
- [x] Docker Compose configuration for running Redis locally.
- [x] Gateway middleware for CORS, cookies, request logging, and protected `/api/me`.
- [x] Firebase client-side Google sign-in integrated with the authentication API.
- [x] Client-side protected routes and authentication-based redirects.

### 🎨 Frontend & Dashboard

- [x] React + Vite + Tailwind CSS landing page.
- [x] Animated AI agent cards and feature sections.
- [x] Dashboard preview and responsive UI.
- [x] Responsive dashboard shell with expandable desktop navigation and mobile sidebar drawer.
- [x] User profile details and interview-coin balance display.
- [x] Logout interface.
- [x] Interview statistics, refresh and error states, and separate technical and HR performance charts.
- [ ] Verify dashboard data end to end; the current question count includes all generated questions, not just answered questions.

### 📄 AI Resume Scorer

- [x] Dedicated Resume Service for PDF uploads and AI-powered resume analysis.
- [x] PDF text extraction and processing.
- [x] Groq + LangChain-powered resume analysis agent.
- [x] MongoDB storage and Redis caching for resume analysis.
- [x] Protected Resume Scorer page at `/scorer`.
- [x] PDF selection and drag-and-drop validation, file-size feedback, loading states, and authenticated uploads.
- [x] Resume analysis requests a 10-coin deduction; re-upload can return to the previous report.
- [x] Structured JSON-based AI resume analysis with safe parsing and field normalization.
- [x] Nested education, project, and experience data storage.
- [x] ATS analysis results dashboard.
- [x] Resume re-upload functionality while preserving the previous successful result until replacement analysis completes.

### 📝 AI Resume Builder

- [x] Protected Resume Builder route at `/resume`.
- [x] Form-data foundation for personal information, professional summary, skills, experience, projects, and education.
- [x] Redux Toolkit integration for sharing resume-analysis state.
- [x] Six-step resume-building workflow.
- [x] Progress navigation and responsive ATS-style resume preview.
- [x] Print-to-PDF functionality.
- [x] Interview-coin deduction for resume downloads through the Auth Service.

### 🤖 AI Interview Service

- [x] Interview Service with authenticated API Gateway routing.
- [x] MongoDB interview schema with question, answer, feedback, progress, and report fields.
- [x] Groq + LangChain integration with LangGraph orchestration.
- [x] Dedicated prompt templates for:
  - HR interviews
  - Technical interviews
  - Answer evaluation and feedback
  - Interview summaries
- [x] Interview start endpoint that generates and persists questions.
- [x] Answer submission endpoint with per-answer feedback and progress tracking.
- [x] Automatic final summary, score, strengths, weaknesses, and recommendations after the last answer.
- [x] Authenticated interview retrieval by interview ID.
- [x] Protected React routes for interview setup, interview room, and report pages.
- [x] Interview setup UI for role, HR/technical type, and optional resume-based personalization.
- [x] Interview-room UI with an AI avatar, webcam toggle, browser speech-recognition support, countdown timer, written-answer area, and Monaco code editor.

- [x] Answer submission, per-question feedback, question progression, and completed-interview report UI.
- [x] Browser speech synthesis and speech recognition, a countdown with automatic submission, webcam preview, and a code editor.
- [x] Interview history and statistics endpoint with per-user Redis caching and cache invalidation on interview changes.

> 🚧 The interview workflow still needs end-to-end testing and production hardening. Browser speech and camera features depend on browser support and permissions.

### 🗺️ Roadmap Service (in progress)

- [x] Express service, MongoDB connection and model, and authenticated gateway proxy.
- [x] Roadmap-generation agent and prompt using target role, target package, and optional resume context.
- [x] Resource agent that requests documentation links and searches YouTube for each module.
- [x] LangGraph workflow connecting roadmap generation to resource enrichment.
- [x] Generation and user-scoped retrieval endpoints with MongoDB persistence and one-hour Redis caching.
- [x] Protected `/roadmap` page with role, target package, optional resume, and generation controls.
- [x] Roadmap results with expandable modules, descriptions, difficulty, duration, and HTTP(S) resource links.
- [x] History drawer with loading, empty, error and retry states, saved-roadmap selection, and refresh after generation.
- [ ] Test the complete generation and history workflow.
- [ ] Make coin charging reliable: the frontend requests 20 coins before generation, so a failed request can still leave the user charged.

Generated article links and video results need verification before they are presented as trusted learning resources.

### 💳 Billing Service (in progress)

- [x] Express service with MongoDB connection, billing model, Razorpay configuration, and an authenticated gateway proxy.
- [x] Starter plan configuration (₹199 for 300 coins), order creation and payment-signature verification controllers, mounted behind billing routes.
- [x] Protected `/billing` page, sidebar navigation, and checkout handler that attempts verification followed by coin crediting.
- [x] Free and starter pricing cards, Razorpay checkout script, and payment loading, dismissal, and error states.
- [ ] Secure coin crediting and payment ownership, make processing and retries safe, and test the complete payment flow before enabling purchases.

**Billing is not ready for purchases.** The session-authenticated `/api/auth/add-coins` endpoint accepts a client-supplied coin amount without checking a verified payment. The checkout handler calls it separately after verification; the billing verification endpoint itself does not credit coins or check order ownership.

---

## 🏗️ System Architecture

FresherAI follows a microservices-based architecture where the API Gateway acts as the single entry point for frontend requests.

```text
React client :5173 → API Gateway :6000
                        ├─ Auth Service :6001 → Firebase, MongoDB, Redis
                        ├─ Resume Service :8003 → MongoDB, Redis, Groq
                        ├─ Interview Service :6003 → MongoDB, Redis, Groq
                        ├─ Roadmap Service :6004 → MongoDB, Redis, Groq, YouTube API
                        └─ Billing Service :6005 → MongoDB, Razorpay (in progress)
```

Roadmap results and saved history have frontend views. Billing order and verification controllers and a checkout UI are connected; secure coin crediting remains incomplete.

### 🔍 Architecture Highlights

- **API Gateway:** Centralized entry point for routing and authentication middleware.
- **Auth Service:** Handles Firebase token verification, user management, and Redis-backed sessions.
- **Resume Service:** Handles PDF extraction, AI-powered resume analysis, and result storage.
- **Interview Service:** Generates interview questions, feedback, summaries, and dashboard analytics.
- **Roadmap Service:** Generates and stores user-owned learning roadmaps and suggests resources through an agent workflow.
- **Billing Service:** Razorpay order and payment-verification routes; secure payment-linked coin crediting remains unfinished.
- **MongoDB:** Persistent storage for user profiles, resume analyses, and interview records.
- **Redis:** Session management and caching for resume analysis, interview analytics, and roadmaps.
- **Groq + LangChain:** Powers LLM-based resume analysis and interview-related AI capabilities.

The independent service architecture makes it easier to introduce new features without putting every responsibility into a single backend application.

---

## 📁 Project Structure

```text
FresherAI/
│
├── backend/
│   │
│   ├── gateway/                 # Public API Gateway
│   │
│   ├── shared/
│   │   └── redis/               # Shared Redis client
│   │
│   ├── docker-compose.yml       # Local Redis configuration
│   │
│   └── services/
│       │
│       ├── auth/                # Authentication Service
│       │   ├── configs/         # MongoDB & Firebase configuration
│       │   ├── controllers/     # Authentication logic
│       │   └── models/          # User schema
│       │
│       ├── resume/              # Resume Analysis Service
│       │   ├── agents/          # AI resume analysis agent
│       │   ├── controllers/     # Upload & retrieval logic
│       │   ├── middleware/      # PDF upload validation
│       │   └── models/          # Resume analysis schema
│       │
│       ├── interview/           # AI Interview Service
│       │   ├── agents/          # Question, feedback & summary agents
│       │   ├── graph/           # LangGraph workflow and state
│       │   ├── prompts/         # HR, technical, feedback & summary
│       │   ├── controllers/     # Interview workflow handlers
│       │   ├── routes/          # Interview API routes
│       │   └── models/          # Interview schema
│       │
│       ├── billing/             # Billing service foundation
│       │   ├── config/          # MongoDB and Razorpay configuration
│       │   ├── controllers/     # Order and verification handlers
│       │   ├── routes/          # Billing API routes
│       │   └── modles/          # Billing schema (current directory name)
│       │
│       └── roadmap/             # AI roadmap service
│           ├── agents/          # Roadmap and resource agents
│           ├── configs/         # MongoDB, LLM, prompt and YouTube search
│           ├── graph/           # Agent workflow and state
│           ├── controllers/     # Generation, retrieval and caching
│           ├── routes/          # Roadmap API routes
│           └── models/          # Roadmap and module schemas
│
└── frontend/
    │
    ├── src/
    │   ├── pages/               # Home & Dashboard pages
    │   ├── components/          # Reusable UI components
    │   ├── apis/                # Gateway API integration
    │   ├── redux/               # Redux Toolkit state management
    │   └── utils/                # Axios & Firebase configuration
    │
    └── package.json
```

---

## ⚙️ Getting Started

Follow these steps to run FresherAI locally.

### 📌 Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org/)
- [MongoDB](https://www.mongodb.com/)
- [Docker Desktop](https://www.docker.com/) or Docker Engine
- Firebase project with Admin SDK service-account credentials
- Groq API key

### 1️⃣ Clone the Repository

```bash
git clone <your-repository-url>
cd FresherAI
```

### 2️⃣ Configure Environment Variables

Create the following environment files.

**📂 `backend/gateway/.env`**

```env
PORT=6000
FRONTEND_URL=http://localhost:5173

AUTH_SERVICE_URL=http://localhost:6001
RESUME_SERVICE_URL=http://localhost:8003
INTERVIEW_SERVICE_URL=http://localhost:6003
ROADMAP_SERVICE_URL=http://localhost:6004
BILLING_SERVICE_URL=http://localhost:6005
```

**📂 `backend/services/auth/.env`**

```env
PORT=6001

MONGODB_URI=your_mongodb_connection_string
REDIS_URL=redis://localhost:6379
```

**📂 `backend/services/resume/.env`**

```env
PORT=8003

MONGODB_URI=your_mongodb_connection_string
REDIS_URL=redis://localhost:6379

GROQ_API_KEY=your_groq_api_key
```

**📂 `backend/services/interview/.env`**

```env
PORT=6003

MONGODB_URI=your_mongodb_connection_string
REDIS_URL=redis://localhost:6379
GROQ_API_KEY=your_groq_api_key
```

**📂 `backend/services/roadmap/.env`**

```env
PORT=6004
MONGODB_URI=your_mongodb_connection_string
REDIS_URL=redis://localhost:6379
GROQ_API_KEY=your_groq_api_key
YOUTUBE_API_KEY=your_youtube_data_api_key
```

The resource agent uses the YouTube key to search for learning videos.

**📂 `backend/services/billing/.env`**

```env
PORT=6005
MONGODB_URI=your_mongodb_connection_string
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
```

**📂 `frontend/.env`**

```env
VITE_BACKEND_URL=http://localhost:6000
VITE_FIREBASE_APIKEY=your_firebase_api_key
VITE_RAZORPAY_KEY_ID=your_razorpay_key_id
```

Set `VITE_BACKEND_URL` to the gateway's actual address and `FRONTEND_URL` to the frontend origin allowed by CORS. The purchase UI and checkout script are present, but billing must be secured and tested before accepting payments.

**🔥 Firebase Admin Configuration**

Place your Firebase Admin service-account JSON file at:

```text
backend/services/auth/serviceAccountKey.json
```

> 🔒 **Security:** Never commit `.env` files or Firebase service-account credentials. Make sure they are excluded through `.gitignore`.

### 3️⃣ Start Redis

Open a terminal:

```bash
cd backend
docker compose up -d
```

### 4️⃣ Start the Authentication Service

```bash
cd backend/services/auth

npm install
npm run dev
```

### 5️⃣ Start the API Gateway

Open another terminal:

```bash
cd backend/gateway

npm install
npm run dev
```

### 6️⃣ Start the Frontend

Open another terminal:

```bash
cd frontend

npm install
npm run dev
```

### 7️⃣ Start the Resume Service

When working on resume analysis:

```bash
cd backend/services/resume

npm install
npm run dev
```

### 8️⃣ Start the Interview Service

When working on interview features:

```bash
cd backend/services/interview

npm install
npm run dev
```

### 9️⃣ Start the Roadmap Service

```bash
cd backend/services/roadmap

npm install
npm run dev
```

The service exposes generation and retrieval routes through the authenticated gateway.

### 🔟 Start the Billing Service

```bash
cd backend/services/billing

npm install
npm run dev
```

The service exposes its root response and the order creation and verification routes.

### Backend Dockerfiles

The gateway and all five services include Node.js 22 Dockerfiles. Build each image with `backend/` as the build context; for example:

```bash
docker build -f backend/gateway/Dockerfile -t fresherai-gateway backend
```

The Dockerfiles set ports `8000`–`8005` for the gateway, auth, resume, interview, roadmap, and billing services respectively. These differ from the local Node defaults in the table below; set service URLs and port mappings accordingly. The Compose file currently starts Redis only. The Dockerfiles exclude `.env` files and Firebase service-account JSON, so supply configuration and mount the auth credential file at runtime. Container builds and the full deployment have not been verified here.

---

## 🌐 Application URLs

| Service           | URL                   | Port   |
| ----------------- | --------------------- | ------ |
| Frontend          | http://localhost:5173 | `5173` |
| API Gateway       | http://localhost:6000 | `6000` |
| Auth Service      | http://localhost:6001 | `6001` |
| Resume Service    | http://localhost:8003 | `8003` |
| Interview Service | http://localhost:6003 | `6003` |
| Roadmap Service   | http://localhost:6004 | `6004` |
| Billing Service   | http://localhost:6005 | `6005` |

### ❤️ Current Health Checks

| Endpoint                     | Description           |
| ---------------------------- | --------------------- |
| `GET /` on port `6000`       | API Gateway response  |
| `GET /` on port `6001`       | Auth Service response |
| `GET http://localhost:5173/` | FresherAI home page   |

---

## 🔌 Current API Endpoints

The following endpoints are currently part of the implemented API.

| Endpoint                 | Method | Description                                                                 |
| ------------------------ | ------ | --------------------------------------------------------------------------- |
| `/api/auth/login`        | `POST` | Verifies Firebase ID token, creates/fetches user, and stores Redis session. |
| `/api/auth/logout`       | `GET`  | Intended to delete Redis session and clear session cookie.                  |
| `/api/me`                | `GET`  | Returns user information from a valid Redis-backed session.                 |
| `/api/resume/upload`     | `POST` | Authenticated PDF upload and AI resume analysis.                            |
| `/api/resume/get-resume` | `GET`  | Retrieves resume analysis, preferring Redis cache before MongoDB.           |
| `/api/auth/user-coins`   | `POST` | Deducts interview coins for actions such as resume downloads.               |
| `/api/auth/add-coins`    | `POST` | Adds a client-supplied coin amount to the session user; not tied to payment verification. |
| `/api/interview/start`   | `POST` | Generates questions and creates an authenticated interview session.         |
| `/api/interview/answer`  | `POST` | Saves an answer, evaluates it, and advances the interview.                  |
| `/api/interview/all`     | `GET`  | Returns the user’s interviews, aggregate statistics, and HR/technical performance data. |
| `/api/interview/:id`     | `GET`  | Retrieves an authenticated user’s interview and current report data.        |
| `/api/roadmap/generate` | `POST` | Generates and saves a roadmap for the authenticated user.                    |
| `/api/roadmap/all`      | `GET`  | Lists the authenticated user’s saved roadmaps.                              |
| `/api/roadmap/:id`      | `GET`  | Retrieves one of the authenticated user’s roadmaps.                         |
| `/api/billing/create`   | `POST` | Creates a Razorpay order for a configured plan.                             |
| `/api/billing/verify`   | `POST` | Checks a payment signature and updates the billing record.                  |

### 📤 Authentication Flow

1. The frontend authenticates the user through Firebase Google Sign-in.
2. Firebase generates an ID token.
3. The client sends the token to `/api/auth/login`.
4. The API Gateway forwards the request to the Auth Service.
5. Firebase Admin verifies the ID token.
6. The Auth Service creates or retrieves the user from MongoDB.
7. A Redis-backed session is created and the session cookie is returned.

**Login request example:**

```json
{
  "token": "firebase_id_token"
}
```

### 📄 Resume Upload Flow

Send an authenticated `multipart/form-data` request to:

```text
POST /api/resume/upload
```

Use the following field name:

```text
resume
```

The API Gateway forwards the authenticated user ID to the Resume Service for PDF processing, AI analysis, and storage.

### 🤖 Interview Flow

Start an interview through the authenticated gateway:

```json
{
  "type": "technical",
  "role": "Frontend Developer",
  "useResume": false,
  "resume": {}
}
```

Submit each answer with the returned interview ID:

```json
{
  "interviewId": "mongodb_interview_id",
  "answer": "candidate answer"
}
```

The service returns the next question until the final answer. The final response includes the completed interview report generated by the summary agent.

### 🗺️ Roadmap Generation Flow

The protected Roadmap Builder accepts a target role and package, with optional resume context. It requests a 20-coin deduction, then calls `POST /api/roadmap/generate`. The authenticated service validates the request, runs the roadmap and resource agents in sequence, saves the result to MongoDB, and returns it. Individual roadmaps and user lists are cached in Redis for one hour; creating a roadmap invalidates the list cache.

The result view displays an overview and expandable modules; the history drawer can reload saved roadmaps and refreshes after generation. The coin deduction happens before generation, so a failed generation may still cost coins. The flow needs end-to-end testing.

### 💳 Billing Flow (in progress)

The protected `/billing` page has a handler that creates an order for the starter plan, opens Razorpay Checkout, verifies the payment, and separately requests a coin balance update. The pricing cards invoke this handler and the frontend loads the Razorpay checkout script. The page handles loading, dismissal, and payment errors. This flow has not been verified end to end.

Coin crediting is not securely coupled to a verified payment: `/api/auth/add-coins` accepts a user-supplied amount, and the billing verification handler does not check that the order belongs to the requesting user. Move entitlement and crediting to a trusted, idempotent server-side payment flow before enabling purchases.

---

## 🚧 Known Issues & Work in Progress

The following areas still need attention:

- [ ] Correct cookie option names to `httpOnly` and `sameSite` and configure `secure`/`sameSite` appropriately for local and deployed environments. The current code sets `secure: true` and uses lowercase option names.
- [ ] Set `VITE_BACKEND_URL` and `FRONTEND_URL` for each environment and test authentication and CORS.
- [ ] Add input validation, user-friendly authentication errors, and API tests.
- [ ] Test roadmap generation, result rendering, resource links, history selection, and cache refresh end to end.
- [ ] Move roadmap and resume-analysis charging into a reliable server-side workflow and handle failed requests; both currently deduct coins before the operation.
- [ ] Secure `/api/auth/add-coins`: tie credits and amounts to verified, user-owned payments on the server and ensure safe repeat processing.
- [ ] Test billing checkout, payment failures, retries, and coin updates end to end after securing coin crediting.
- [ ] Validate generated roadmap content and verify AI-generated article and video links.
- [ ] Test Resume Scorer with invalid PDFs, failed uploads, and replacement analyses.
- [ ] Add formal schema validation and automated tests for malformed LLM responses.
- [ ] Persist Resume Builder form data in the backend.
- [ ] Add request validation and automated tests for interview authorization and invalid payloads.
- [ ] Test the connected interview UI, answer submission, timer expiry, feedback, and report flow end to end.
- [ ] Test interview analytics and cache invalidation; the dashboard labels all generated questions as solved, including unanswered questions.
- [ ] Add interrupted-interview recovery and resume-context integration.

---

## 🛣️ Upcoming Development Roadmap

The next development milestones are:

| Priority | Task                                                 | Status     |
| -------- | ---------------------------------------------------- | ---------- |
| 1        | Align frontend API URL and test authentication flows | 🔄 Pending |
| 2        | Add PDF extraction and AI response validation tests  | 🔄 Pending |
| 3        | Persist Resume Builder data in the backend           | 🔄 Pending |
| 4        | Add interview validation and automated tests         | 🔄 Pending |
| 5        | Test and harden AI-powered mock interview UI          | 🔄 Pending |
| 6        | Test Roadmap Builder and make charging reliable      | 🔄 In progress |
| 7        | Connect and harden Billing Service                   | 🔄 In progress |

---

## 🛠️ Tech Stack

### 🎨 Frontend

- React.js
- Vite
- Tailwind CSS
- Motion
- React Router
- Redux Toolkit
- React Redux
- Recharts
- react-to-print

### ⚙️ Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- Redis
- Docker Compose
- Multer
- pdf-parse
- express-http-proxy

### 🤖 AI & Authentication

- Groq API
- LangChain
- Firebase Authentication
- Firebase Admin SDK
- Razorpay SDK (billing integration in progress)

### 🔧 Development Tools

- Git & GitHub
- Axios
- dotenv
- nodemon

---

## 🎯 Project Vision

FresherAI aims to become a complete AI-powered interview preparation ecosystem where students can:

- 📄 Build professional, ATS-friendly resumes.
- 🎯 Analyze resumes and identify improvement areas.
- 🤖 Practise personalized HR and technical interviews.
- 🧠 Receive AI-powered answer evaluation.
- 📊 Track interview performance and progress.
- 🗺️ Follow personalized learning roadmaps.
- 💡 Improve confidence before real-world interviews.

---

## 👨‍💻 Development Status

**FresherAI is actively under development.**

The authentication foundation, resume analysis, resume builder, interview workflow, dashboard analytics, and roadmap generation with result and history views are implemented. Billing routes and purchase controls are present, but secure payment-linked coin crediting remains unfinished. End-to-end testing and production hardening are ongoing.

<p align="center">
  <b>🚀 Building smarter interview preparation, one feature at a time!</b>
</p>
