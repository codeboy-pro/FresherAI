# 🚀 FresherAI

<p align="center">
  <img src="frontend/public/logo.png" alt="FresherAI logo" width="110" />
</p>

<p align="center">
  <strong>Practice smarter. Interview better. Grow with confidence.</strong>
</p>

<p align="center">
  An AI-powered career preparation platform for students, freshers, and job seekers.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-Frontend-61DAFB?logo=react&logoColor=black" alt="React" />
  <img src="https://img.shields.io/badge/Node.js-Backend-339933?logo=node.js&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/MongoDB-Database-47A248?logo=mongodb&logoColor=white" alt="MongoDB" />
  <img src="https://img.shields.io/badge/Redis-Cache-DC382D?logo=redis&logoColor=white" alt="Redis" />
  <img src="https://img.shields.io/badge/LangGraph-AI%20Workflows-6D28D9" alt="LangGraph" />
</p>

---

## 📖 About FresherAI

**FresherAI** helps users prepare for job opportunities through a set of connected tools:

- 📄 Build an ATS-conscious resume.
- 🎯 Analyze a PDF resume and review AI-generated feedback.
- 🤖 Practice HR and technical interviews with an AI interviewer.
- 📊 Review interview feedback and dashboard analytics.
- 🗺️ Generate a role-based learning roadmap with suggested resources.
- 💳 Manage interview coins through a billing interface.

The application uses a React frontend and an Express API Gateway. The gateway routes requests to separate Auth, Resume, Interview, Roadmap, and Billing services.

> 🚧 **Development status:** FresherAI is under active development. The main workflows are implemented, but production security, payment handling, validation, and end-to-end testing require further work. In particular, billing should not be enabled for real purchases until coin crediting is secured.

---

## 🧭 Table of Contents

- [Features](#-features)
- [Architecture](#-architecture)
- [Authentication Flow](#-authentication-flow)
- [Resume Scorer Flow](#-resume-scorer-flow)
- [Resume Builder Flow](#-resume-builder-flow)
- [AI Interview Flow](#-ai-interview-flow)
- [Dashboard Analytics](#-dashboard-analytics)
- [Roadmap Generation Flow](#-roadmap-generation-flow)
- [Billing and Interview Coins](#-billing-and-interview-coins)
- [Project Structure](#-project-structure)
- [Tech Stack](#-tech-stack)
- [Frontend Routes](#-frontend-routes)
- [API Endpoints](#-api-endpoints)
- [Getting Started](#-getting-started)
- [Docker](#-docker)
- [Known Limitations and Next Steps](#-known-limitations-and-next-steps)

---

## ✨ Features

### 🔐 Authentication

- Google sign-in using Firebase Authentication.
- Firebase ID-token verification using Firebase Admin.
- MongoDB user records with profile details and interview-coin balance.
- Redis-backed sessions and a session cookie.
- Protected frontend routes and gateway authentication.

### 📄 Resume Scorer

- PDF selection and drag-and-drop upload.
- Server-side PDF text extraction.
- AI-generated score, suggested role, strengths, weaknesses, missing skills, and recommendations.
- MongoDB persistence and Redis caching.
- Re-upload flow that keeps the previous analysis until a replacement succeeds.

### 📝 Resume Builder

- Six sections: personal information, summary, skills, experience, projects, and education.
- Responsive form navigation and ATS-style preview.
- Browser print-to-PDF flow.
- A frontend request to deduct coins before downloading.

### 🤖 AI Mock Interviews

- HR and technical interview setup.
- Optional resume context for question generation.
- AI-generated questions with difficulty and time limits.
- Written answers, browser speech recognition, webcam preview, and a Monaco code editor.
- Per-answer AI feedback and a final interview report.
- Interview history and dashboard statistics.

### 🗺️ Roadmap Builder

- Generate a learning path for a target role and target package.
- Optionally use the user's resume analysis as context.
- View expandable learning modules with duration, difficulty, and resource links.
- Reopen saved roadmaps through the history drawer.

### 💳 Billing — In Progress

- Free and Starter coin-pack UI.
- Razorpay order creation and signature-verification routes.
- Checkout interface and a separate coin-credit request.

**Payment-linked coin crediting is not yet secure or production-ready.**

---

## 🏗️ Architecture

```mermaid
flowchart TB
    Browser["React + Vite frontend"]
    Firebase["Firebase Authentication"]
    Gateway["Express API Gateway"]

    Auth["Auth Service"]
    Resume["Resume Service"]
    Interview["Interview Service"]
    Roadmap["Roadmap Service"]
    Billing["Billing Service"]

    MongoDB[("MongoDB")]
    Redis[("Redis")]
    Groq["Groq LLM via LangChain"]
    YouTube["YouTube Data API"]
    Razorpay["Razorpay"]

    Browser -->|"Google sign-in"| Firebase
    Browser -->|"HTTP requests + session cookie"| Gateway

    Gateway --> Auth
    Gateway -->|"Authenticated + user ID"| Resume
    Gateway -->|"Authenticated + user ID"| Interview
    Gateway -->|"Authenticated + user ID"| Roadmap
    Gateway -->|"Authenticated + user ID"| Billing

    Auth --> Firebase
    Auth --> MongoDB
    Auth --> Redis

    Resume --> MongoDB
    Resume --> Redis
    Resume --> Groq

    Interview --> MongoDB
    Interview --> Redis
    Interview --> Groq

    Roadmap --> MongoDB
    Roadmap --> Redis
    Roadmap --> Groq
    Roadmap --> YouTube

    Billing --> MongoDB
    Billing --> Razorpay
```

### Service responsibilities

| Component | Responsibility |
| --- | --- |
| **Frontend** | User interface, route protection, forms, interview interaction, and charts |
| **API Gateway** | Request routing, CORS, session checks, and user-ID forwarding |
| **Auth Service** | Firebase token verification, user records, sessions, and coin endpoints |
| **Resume Service** | PDF upload, text extraction, AI analysis, persistence, and caching |
| **Interview Service** | Question generation, answer feedback, final reports, and analytics |
| **Roadmap Service** | Roadmap generation, resource enrichment, history, and caching |
| **Billing Service** | Razorpay order creation and payment-signature verification |

The gateway validates Redis-backed sessions for Resume, Interview, Roadmap, and Billing requests. It forwards the authenticated user ID in `x-user-id`.

> The downstream services rely on this header. They should only be reachable through trusted infrastructure that prevents clients from bypassing the gateway or supplying their own user identity.

---

## 🔐 Authentication Flow

```mermaid
sequenceDiagram
    participant U as User
    participant F as React frontend
    participant FB as Firebase
    participant G as API Gateway
    participant A as Auth Service
    participant M as MongoDB
    participant R as Redis

    U->>F: Select Google sign-in
    F->>FB: Open sign-in popup
    FB-->>F: Firebase ID token
    F->>G: POST /api/auth/login
    G->>A: Forward token
    A->>FB: Verify ID token
    A->>M: Find or create user
    A->>R: Store session
    A-->>F: Session cookie + user details
    F->>G: GET /api/me
    G->>R: Validate session
    G-->>F: Current user
```

The session record includes user details and the interview-coin balance. The frontend uses the current user to protect routes and show account information.

**Current limitation:** cookie option names and deployment settings need correction and testing. The source currently uses lowercase `httponly` and `samesite`; Express expects `httpOnly` and `sameSite`.

---

## 📄 Resume Scorer Flow

```mermaid
flowchart LR
    A["Select PDF"] --> B["Gateway session check"]
    B --> C["Resume Service"]
    C --> D["Extract PDF text"]
    D --> E["Groq resume analysis"]
    E --> F["Parse and normalize JSON"]
    F --> G[("MongoDB")]
    G --> H[("Redis cache")]
    H --> I["Redux state"]
    I --> J["Resume insights UI"]
```

1. The user selects a PDF; the frontend checks the file type and size.
2. The frontend requests a coin deduction and sends the PDF as `multipart/form-data`.
3. The gateway authenticates the session and forwards the user ID.
4. The Resume Service extracts text and sends it to the resume analysis agent.
5. The service parses and normalizes the model response.
6. The result is saved in MongoDB and cached in Redis.
7. The frontend stores the result in Redux and renders the score and insights.

The result includes fields such as `score`, `suggestedRole`, `strengths`, `weaknesses`, `missingSkills`, and `recommendations`.

> The frontend currently requests a **10-coin deduction before analysis**. A failed analysis can still leave the user charged.

---

## 📝 Resume Builder Flow

```mermaid
flowchart LR
    A["Personal information"] --> B["Summary"]
    B --> C["Skills"]
    C --> D["Experience"]
    D --> E["Projects"]
    E --> F["Education"]
    F --> G["ATS-style preview"]
    G --> H["Coin request"]
    H --> I["Browser print / save as PDF"]
```

The builder uses local React state for its form data and renders a responsive preview. `react-to-print` opens the browser print dialog.

> Builder form data is currently held locally and is not persisted in the backend. Downloading requests a 10-coin deduction before the print dialog opens.

---

## 🤖 AI Interview Flow

### User journey

1. Choose an interview role and select **HR** or **technical**.
2. Optionally provide resume context.
3. Start the interview and load the saved question set.
4. Answer each question using text, supported browser speech recognition, or the code editor.
5. Receive AI feedback for each answer.
6. After the last answer, open the final performance report.
7. View aggregate interview analytics on the dashboard.

### LangGraph workflow

The interview graph has three AI nodes: question generation, feedback, and summary. The controller invokes the graph separately when starting an interview and when submitting an answer.

```mermaid
flowchart TD
    UI["Frontend: start interview or submit answer"]
    Controller["Interview controller"]
    Router{"Graph action"}

    UI --> Controller --> Router

    Router -->|"start"| InterviewNode["Interview node"]
    InterviewNode --> InterviewAgent["Interview agent"]
    InterviewAgent --> Questions["Groq: generate question set"]
    Questions --> Save["Controller saves interview in MongoDB"]

    Router -->|"feedback"| FeedbackNode["Feedback node"]
    FeedbackNode --> FeedbackAgent["Feedback agent"]
    FeedbackAgent --> Feedback["Groq: evaluate current answer"]

    Feedback --> Completed{"Last question?"}
    Completed -->|"No"| Next["Return feedback + next saved question"]
    Completed -->|"Yes"| SummaryNode["Summary node"]
    SummaryNode --> SummaryAgent["Summary agent"]
    SummaryAgent --> Report["Groq: generate final report"]
    Report --> Persist["Controller saves completed interview"]
```

**Important:** the graph generates a question set at the start. The application then advances through the saved questions; it does not generate a new question after every answer.

### Interview data

The interview document stores:

- User ID, target role, interview type, and status.
- Current question index.
- Questions, answers, difficulty, timer, and feedback.
- Final score, summary, strengths, weaknesses, and recommendations.

The feedback model includes dimensions such as correctness, clarity, relevance, communication, problem solving, and creativity.

### Browser capabilities

The interview room uses browser APIs for speech synthesis, optional speech recognition, and webcam preview. Availability and permissions vary by browser. The countdown and automatic submission are currently client-side and need further testing; they are not server-enforced.

---

## 📊 Dashboard Analytics

The dashboard requests the authenticated user's interview history and displays:

- Total interviews.
- Total questions.
- Completed interviews.
- Average score for completed interviews.
- Technical and HR performance charts across feedback dimensions.

The Interview Service caches the analytics response in Redis and invalidates it when interview data changes.

> **Known mismatch:** the current `totalQuestions` calculation counts generated questions across interviews, including unanswered ones, while the dashboard labels it “Questions Solved.”

---

## 🗺️ Roadmap Generation Flow

```mermaid
flowchart TD
    A["Role + target package + optional resume"] --> B["POST /api/roadmap/generate"]
    B --> C["Roadmap LangGraph"]
    C --> D["Roadmap agent"]
    D --> E["Groq: generate modules"]
    E --> F["Resource agent"]
    F --> G["Groq: suggest article links"]
    F --> H["YouTube Data API: search tutorials"]
    G --> I["Enriched roadmap"]
    H --> I
    I --> J[("MongoDB")]
    J --> K[("Redis cache")]
    K --> L["Expandable module UI + history"]
```

The Roadmap Service uses two sequential LangGraph nodes:

1. **Roadmap agent:** generates a structured learning path for the role, target package, and optional resume data.
2. **Resource agent:** requests article suggestions and searches YouTube for videos for each module.

Each module can include a title, description, difficulty, duration, article URL, and YouTube URL. Saved roadmaps are scoped to the user and can be reopened from history.

> Suggested links are not guaranteed to be correct or official. The frontend currently requests **20 coins before generation**, so failures can still leave the user charged.

---

## 💳 Billing and Interview Coins

### Current implementation

```mermaid
sequenceDiagram
    participant U as User
    participant F as Frontend
    participant B as Billing Service
    participant RP as Razorpay
    participant A as Auth Service

    U->>F: Choose Starter pack
    F->>B: Create order
    B->>RP: Create Razorpay order
    RP-->>F: Checkout payment result
    F->>B: Verify payment signature
    F->>A: Request coin addition
    A-->>F: Updated balance
```

The current Starter configuration is **₹199 for 300 coins**. New user records start with a default balance of **150 coins**.

### ⚠️ Payment security status

**Do not enable real purchases yet.**

The current `/api/auth/add-coins` endpoint accepts a client-supplied amount without proving that it corresponds to a verified payment. Payment verification and coin crediting are separate requests, and the billing verification flow needs ownership checks and idempotent processing.

Before production:

- Calculate prices and coin amounts on the server.
- Verify that the payment belongs to the authenticated user and expected order.
- Credit coins only through a trusted, payment-linked backend workflow.
- Prevent duplicate credits on retries.
- Test payment success, failure, cancellation, and recovery.

Coin deductions also currently rely on client-supplied amounts and are not a reliable transactional billing system.

---

## 📁 Project Structure

```text
FresherAI/
├── README.md
├── backend/
│   ├── docker-compose.yml         # Redis service
│   ├── package.json               # Shared backend dependencies
│   ├── shared/
│   │   └── redis/
│   ├── gateway/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── utils/
│   │   ├── Dockerfile
│   │   └── index.js
│   └── services/
│       ├── auth/                  # Firebase, sessions, users, coins
│       ├── resume/                # PDF extraction and resume analysis
│       ├── interview/             # LangGraph interview workflow
│       ├── roadmap/               # Roadmap and resource workflow
│       └── billing/               # Razorpay order and verification
└── frontend/
    ├── public/
    ├── src/
    │   ├── apis/                  # API helpers
    │   ├── components/
    │   │   ├── interview/
    │   │   ├── resume/
    │   │   └── roadmap/
    │   ├── pages/                 # Application pages
    │   ├── redux/                 # Shared resume-analysis state
    │   ├── utils/                 # Axios and Firebase setup
    │   ├── App.jsx
    │   └── main.jsx
    └── package.json
```

---

## 🛠️ Tech Stack

| Area | Technologies |
| --- | --- |
| Frontend | React, Vite, React Router, Redux Toolkit |
| UI | Tailwind CSS, Motion, React Icons |
| Charts and editor | Recharts, Monaco Editor, React Circular Progressbar |
| PDF | `pdf-parse`, Multer, `react-to-print` |
| Backend | Node.js, Express, `express-http-proxy` |
| Storage | MongoDB, Mongoose, Redis |
| AI | Groq, LangChain, LangGraph |
| Authentication | Firebase Authentication, Firebase Admin |
| Learning resources | YouTube Data API |
| Payments | Razorpay — integration in progress |
| Containers | Docker, Docker Compose |

---

## 🌐 Frontend Routes

| Route | Page |
| --- | --- |
| `/` | Landing page and sign-in |
| `/dashboard` | Dashboard and interview analytics |
| `/scorer` | Resume upload and analysis |
| `/resume` | Resume Builder and preview |
| `/interview` | Interview setup |
| `/interview/:id` | Interview room |
| `/interview/:id/report` | Completed interview report |
| `/roadmap` | Roadmap Builder and history |
| `/billing` | Interview-coin pricing page |

All routes except the landing page are protected by the frontend's current-user check.

---

## 🔌 API Endpoints

All paths below are accessed through the API Gateway.

### Authentication and user

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `POST` | `/api/auth/login` | Verify a Firebase ID token and create a session |
| `GET` | `/api/auth/logout` | Delete the session and clear the cookie |
| `GET` | `/api/me` | Return the current session user |
| `POST` | `/api/auth/user-coins` | Request a coin deduction |
| `POST` | `/api/auth/add-coins` | Add a client-supplied amount; **not production-safe** |

### Resume

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `POST` | `/api/resume/upload` | Upload and analyze a PDF |
| `GET` | `/api/resume/get-resume` | Retrieve saved resume analysis |

Upload field name: `resume`.

### Interview

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `POST` | `/api/interview/start` | Generate questions and create an interview |
| `POST` | `/api/interview/answer` | Submit an answer and receive feedback |
| `GET` | `/api/interview/all` | Retrieve interview history and analytics |
| `GET` | `/api/interview/:id` | Retrieve a user-owned interview |

Example start request:

```json
{
  "type": "technical",
  "role": "Frontend Developer",
  "useResume": false,
  "resume": {}
}
```

Example answer request:

```json
{
  "interviewId": "YOUR_INTERVIEW_ID",
  "answer": "Your answer"
}
```

### Roadmap

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `POST` | `/api/roadmap/generate` | Generate and save a roadmap |
| `GET` | `/api/roadmap/all` | List the user's roadmaps |
| `GET` | `/api/roadmap/:id` | Retrieve a user-owned roadmap |

Example generation request:

```json
{
  "role": "Backend Developer",
  "targetPackage": "20 LPA",
  "useResume": false
}
```

### Billing

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `POST` | `/api/billing/create` | Create a Razorpay order |
| `POST` | `/api/billing/verify` | Verify a payment signature |

---

## 🚀 Getting Started

### Prerequisites

- Node.js 22.
- npm.
- MongoDB connection.
- Redis.
- Firebase project and Admin service-account credentials.
- Groq API key.
- YouTube Data API key for roadmap video search.
- Razorpay test credentials for billing development.
- Docker and Docker Compose if running Redis or backend images in containers.

### 1. Install dependencies

Install the shared backend dependency:

```bash
cd backend
npm ci
```

Install each service in its own directory:

```bash
cd gateway
npm ci
```

Repeat `npm ci` in:

```text
backend/services/auth
backend/services/resume
backend/services/interview
backend/services/roadmap
backend/services/billing
```

Install frontend dependencies:

```bash
cd frontend
npm ci
```

> Some components currently import `framer-motion`, while the frontend manifest lists `motion`. Verify the dependency/imports are aligned before building.

### 2. Configure the environment

Create environment files locally. These examples show the **direct Node.js defaults**; replace placeholders with your own values.

#### `backend/gateway/.env`

```env
PORT=6000
FRONTEND_URL=http://localhost:5173
REDIS_URL=redis://localhost:6379

AUTH_SERVICE_URL=http://localhost:6001
RESUME_SERVICE_URL=http://localhost:8003
INTERVIEW_SERVICE_URL=http://localhost:6003
ROADMAP_SERVICE_URL=http://localhost:6004
BILLING_SERVICE_URL=http://localhost:6005
```

#### `backend/services/auth/.env`

```env
PORT=6001
MONGODB_URI=YOUR_MONGODB_CONNECTION_STRING
REDIS_URL=redis://localhost:6379
```

The current Firebase Admin configuration imports:

```text
backend/services/auth/serviceAccountKey.json
```

Provide your Firebase Admin service-account JSON at that path for local development. **Never commit or share the file.**

#### `backend/services/resume/.env`

```env
PORT=8003
MONGODB_URI=YOUR_MONGODB_CONNECTION_STRING
REDIS_URL=redis://localhost:6379
GROQ_API_KEY=YOUR_GROQ_API_KEY
```

#### `backend/services/interview/.env`

```env
PORT=6003
MONGODB_URI=YOUR_MONGODB_CONNECTION_STRING
REDIS_URL=redis://localhost:6379
GROQ_API_KEY=YOUR_GROQ_API_KEY
```

#### `backend/services/roadmap/.env`

```env
PORT=6004
MONGODB_URI=YOUR_MONGODB_CONNECTION_STRING
REDIS_URL=redis://localhost:6379
GROQ_API_KEY=YOUR_GROQ_API_KEY
YOUTUBE_API_KEY=YOUR_YOUTUBE_DATA_API_KEY
```

#### `backend/services/billing/.env`

```env
PORT=6005
MONGODB_URI=YOUR_MONGODB_CONNECTION_STRING
RAZORPAY_KEY_ID=YOUR_RAZORPAY_TEST_KEY_ID
RAZORPAY_KEY_SECRET=YOUR_RAZORPAY_TEST_KEY_SECRET
```

#### `frontend/.env`

```env
VITE_BACKEND_URL=http://localhost:6000
VITE_FIREBASE_APIKEY=YOUR_FIREBASE_API_KEY
VITE_RAZORPAY_KEY_ID=YOUR_RAZORPAY_TEST_KEY_ID
```

Set `FRONTEND_URL` to the actual frontend origin and `VITE_BACKEND_URL` to the gateway address. The frontend Firebase configuration also contains project-specific values in `frontend/src/utils/firebase.js`; configure them for your own Firebase project.

**Never put Firebase Admin credentials, Razorpay secrets, Groq keys, database passwords, or session secrets in frontend `VITE_` variables.**

### 3. Start Redis

From `backend/`:

```bash
docker compose up -d redis
```

The current Compose file starts **Redis only**.

### 4. Start backend services

Open a terminal for each service and run `npm run dev` in its directory:

```bash
cd backend/services/auth
npm run dev
```

Repeat for:

```text
backend/services/resume
backend/services/interview
backend/services/roadmap
backend/services/billing
```

Start the gateway:

```bash
cd backend/gateway
npm run dev
```

### 5. Start the frontend

```bash
cd frontend
npm run dev
```

Open the Vite URL shown in the terminal, normally:

```text
http://localhost:5173
```

### Local default ports

| Component | Default port when run directly |
| --- | ---: |
| Frontend | `5173` |
| Gateway | `6000` |
| Auth | `6001` |
| Resume | `8003` |
| Interview | `6003` |
| Roadmap | `6004` |
| Billing | `6005` |
| Redis | `6379` |

> The app's cookie configuration currently needs correction. In particular, secure-cookie settings may affect local HTTP sign-in. Test authentication after fixing the option names and choosing settings for your environment.

---

## 🐳 Docker

The gateway and all five services have Dockerfiles. Each Dockerfile expects **`backend/` as its build context**.

From the repository root:

```bash
docker build -f backend/gateway/Dockerfile -t fresherai-gateway backend
docker build -f backend/services/auth/Dockerfile -t fresherai-auth backend
docker build -f backend/services/resume/Dockerfile -t fresherai-resume backend
docker build -f backend/services/interview/Dockerfile -t fresherai-interview backend
docker build -f backend/services/roadmap/Dockerfile -t fresherai-roadmap backend
docker build -f backend/services/billing/Dockerfile -t fresherai-billing backend
```

### Dockerfile ports

| Component | Port configured in its Dockerfile |
| --- | ---: |
| Gateway | `8000` |
| Auth | `8001` |
| Resume | `8002` |
| Interview | `8003` |
| Roadmap | `8004` |
| Billing | `8005` |

These differ from some direct Node.js defaults. Configure the gateway's service URLs to match the ports and hostnames used by your deployment.

### Docker notes

- `backend/.dockerignore` excludes `.env` files, `node_modules`, uploaded files, and Firebase service-account JSON from the build context.
- Provide environment variables and secrets **at runtime**.
- The current Auth Service imports its Firebase JSON file directly; a container must receive that file at `/app/services/auth/serviceAccountKey.json` through a secure runtime mechanism.
- `localhost` inside a container refers to that container. Use Docker network service names for container-to-container traffic, or an appropriate host address for services running on your machine.
- Docker `--env-file` may pass surrounding quotes literally. Use a Docker-compatible env file and verify values are formatted correctly.
- `docker-compose.yml` currently defines Redis only; it does not start all application services.
- Do not push images that contain `.env` files or service-account keys to a registry.

---

## 🚧 Known Limitations and Next Steps

### Security and billing

- Secure coin crediting so it is tied to a verified, user-owned payment.
- Add idempotent payment processing and safe retry handling.
- Move coin pricing and deduction decisions to trusted server-side logic.
- Handle failed generation and analysis without unfairly charging users.
- Correct session cookie option names and test local and production cookie settings.
- Restrict direct access to internal services that trust `x-user-id`.

### Reliability and validation

- Add request validation and automated API tests.
- Validate LLM responses against explicit schemas.
- Test malformed PDFs, failed AI calls, and resume replacement.
- Improve upload filename handling and temporary-file management.
- Test Redis cache invalidation and behavior during Redis failures.
- Verify generated learning-resource links.

### Product and frontend

- Persist Resume Builder form data.
- Test the complete interview flow, including timer expiry and browser permission failures.
- Improve interrupted-interview recovery.
- Correct the dashboard's “Questions Solved” calculation or label.
- Test PDF printing for long reports and resumes.
- Align `motion` / `framer-motion` imports with installed dependencies.

### Deployment

- Build and verify all container images.
- Define a complete deployment configuration for the gateway, services, databases, networking, and runtime secrets.
- Test CORS, Firebase authentication, Redis connectivity, and service URLs in the deployment environment.

---

## 🎯 Project Vision

FresherAI aims to bring resume preparation, realistic interview practice, performance feedback, and personalized learning paths into one accessible platform.

<p align="center">
  <strong>🚀 Building smarter interview preparation, one feature at a time.</strong>
</p>