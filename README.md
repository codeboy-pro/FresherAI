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

**FresherAI** helps students, freshers, and job seekers prepare for their careers through connected AI-powered tools:

- 📄 Build an ATS-conscious resume.
- 🎯 Analyze a PDF resume and receive feedback.
- 🤖 Practice HR and technical interviews.
- 📊 Review interview reports and performance analytics.
- 🗺️ Generate personalized learning roadmaps.
- 💳 Manage interview coins through a billing interface.

The application uses a React frontend and an Express API Gateway. The gateway routes requests to separate services for authentication, resume analysis, interviews, roadmaps, and billing.

> 🚧 **Development status:** FresherAI is under active development. Core workflows are implemented, but security hardening, payment safety, validation, and end-to-end testing are still required. Billing should not be enabled for real purchases until payment-linked coin crediting is secured.

---

## 🧭 Table of Contents

- [Features](#-features)
- [System Architecture](#-system-architecture)
- [Application Flow](#-application-flow)
- [Authentication Flow](#-authentication-flow)
- [Resume Scorer Flow](#-resume-scorer-flow)
- [Resume Builder Flow](#-resume-builder-flow)
- [AI Interview Flow](#-ai-interview-flow)
- [Interview LangGraph Workflow](#-interview-langgraph-workflow)
- [Dashboard Analytics](#-dashboard-analytics)
- [Roadmap Generation Flow](#-roadmap-generation-flow)
- [Roadmap LangGraph Workflow](#-roadmap-langgraph-workflow)
- [Billing and Interview Coins](#-billing-and-interview-coins)
- [Project Structure](#-project-structure)
- [Tech Stack](#-tech-stack)
- [Frontend Routes](#-frontend-routes)
- [API Endpoints](#-api-endpoints)
- [Getting Started](#-getting-started)
- [Docker](#-docker)
- [Known Limitations](#-known-limitations-and-next-steps)

---

## ✨ Features

### 🔐 Authentication

- Google sign-in using Firebase Authentication.
- Firebase ID-token verification using Firebase Admin.
- MongoDB user records and interview-coin balance.
- Redis-backed sessions and a session cookie.
- Protected frontend routes.

### 📄 Resume Scorer

- PDF selection and drag-and-drop upload.
- PDF text extraction.
- AI-generated score, suggested role, strengths, weaknesses, missing skills, and recommendations.
- MongoDB persistence and Redis caching.
- Re-upload while retaining the previous analysis until a replacement succeeds.

### 📝 Resume Builder

- Six resume sections: personal information, summary, skills, experience, projects, and education.
- Responsive form navigation and ATS-style preview.
- Browser print-to-PDF support.
- Coin deduction request before downloading.

### 🤖 AI Interviews

- HR and technical interview setup.
- Role-based and optional resume-based question generation.
- Written answers, browser speech recognition, webcam preview, and Monaco code editor.
- Per-answer AI feedback.
- Final score, summary, strengths, weaknesses, and recommendations.
- Interview history and analytics.

### 🗺️ Roadmap Builder

- Generate a learning path for a target role and package.
- Optional resume context.
- Expandable modules with difficulty, duration, description, and resource links.
- Saved roadmap history.

### 💳 Billing — In Progress

- Free and Starter coin-pack interface.
- Razorpay order creation and signature verification.
- Checkout UI and a separate coin-credit request.

**Payment-linked coin crediting is not production-ready.**

---

## 🏗️ System Architecture

```mermaid
flowchart TB
    User["👤 User"]
    Frontend["🌐 React Frontend<br/>Vite + Tailwind + Motion"]
    Firebase["🔥 Firebase Authentication"]
    Gateway["🚪 Express API Gateway<br/>Routing + session authentication"]

    Auth["🔐 Auth Service"]
    Resume["📄 Resume Service"]
    Interview["🤖 Interview Service"]
    Roadmap["🗺️ Roadmap Service"]
    Billing["💳 Billing Service"]

    MongoDB[("🍃 MongoDB")]
    Redis[("⚡ Redis")]
    Groq["🧠 Groq LLM<br/>LangChain / LangGraph"]
    YouTube["▶️ YouTube Data API"]
    Razorpay["💳 Razorpay"]

    User --> Frontend
    Frontend -->|"Google sign-in"| Firebase
    Frontend -->|"API requests + session cookie"| Gateway

    Gateway --> Auth
    Gateway -->|"Authenticated user ID"| Resume
    Gateway -->|"Authenticated user ID"| Interview
    Gateway -->|"Authenticated user ID"| Roadmap
    Gateway -->|"Authenticated user ID"| Billing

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

    classDef client fill:#eef2ff,stroke:#6366f1,color:#1e1b4b;
    classDef service fill:#f5f3ff,stroke:#8b5cf6,color:#2e1065;
    classDef storage fill:#ecfdf5,stroke:#10b981,color:#064e3b;
    classDef external fill:#fff7ed,stroke:#f59e0b,color:#78350f;

    class User,Frontend,Gateway client;
    class Auth,Resume,Interview,Roadmap,Billing service;
    class MongoDB,Redis storage;
    class Firebase,Groq,YouTube,Razorpay external;
```

### Service responsibilities

| Component | Responsibility |
| --- | --- |
| **Frontend** | Pages, forms, route protection, interview interaction, and charts |
| **API Gateway** | Routing, CORS, session checks, and user-ID forwarding |
| **Auth Service** | Firebase verification, users, sessions, and coin endpoints |
| **Resume Service** | PDF extraction, AI resume analysis, storage, and caching |
| **Interview Service** | Questions, answer feedback, reports, and analytics |
| **Roadmap Service** | Roadmap generation, resources, history, and caching |
| **Billing Service** | Razorpay orders and payment-signature verification |

The gateway checks the session and forwards the authenticated user ID as `x-user-id` to protected services.

> Internal services trust this header. Production deployment must prevent untrusted clients from bypassing the gateway and providing their own user ID.

---

## 🧭 Application Flow

```mermaid
flowchart TD
    Start(["User opens FresherAI"]) --> Login["Google sign-in"]
    Login --> Dashboard["Dashboard"]

    Dashboard --> ResumeBuilder["📝 Resume Builder"]
    Dashboard --> ResumeScorer["📄 Resume Scorer"]
    Dashboard --> InterviewSetup["🤖 Interview Setup"]
    Dashboard --> RoadmapBuilder["🗺️ Roadmap Builder"]
    Dashboard --> BillingPage["💳 Billing"]

    ResumeBuilder --> ResumePreview["Preview / print resume"]
    ResumeScorer --> ResumeInsights["AI resume insights"]

    InterviewSetup --> InterviewRoom["Interview room"]
    InterviewRoom --> InterviewReport["Interview report"]
    InterviewReport --> Analytics["Dashboard analytics"]

    RoadmapBuilder --> RoadmapResult["Learning modules and resources"]
    RoadmapResult --> RoadmapHistory["Saved roadmap history"]

    BillingPage --> Coins["Interview coin balance"]
```

---

## 🔐 Authentication Flow

```mermaid
sequenceDiagram
    actor User
    participant UI as React Frontend
    participant FB as Firebase Auth
    participant GW as API Gateway
    participant Auth as Auth Service
    participant DB as MongoDB
    participant Cache as Redis

    User->>UI: Select Google sign-in
    UI->>FB: Open Google sign-in popup
    FB-->>UI: Firebase ID token

    UI->>GW: POST /api/auth/login
    GW->>Auth: Forward token
    Auth->>FB: Verify ID token
    FB-->>Auth: Verified identity

    Auth->>DB: Find or create user
    DB-->>Auth: User record
    Auth->>Cache: Create session
    Auth-->>UI: Session cookie + user details

    UI->>GW: GET /api/me
    GW->>Cache: Validate session cookie
    Cache-->>GW: Session data
    GW-->>UI: Current user
```

> The current cookie options require correction: Express expects `httpOnly` and `sameSite`, while the source uses lowercase option names. Local HTTP and deployed HTTPS settings also need testing.

---

## 📄 Resume Scorer Flow

```mermaid
flowchart LR
    Upload["📤 Select PDF"] --> Coins["Request coin deduction"]
    Coins --> Gateway["Gateway session check"]
    Gateway --> Service["Resume Service"]
    Service --> Extract["Extract PDF text"]
    Extract --> Agent["Resume Agent"]
    Agent --> Groq["Groq LLM"]
    Groq --> Parse["Parse and normalize JSON"]
    Parse --> Mongo[("MongoDB")]
    Mongo --> Redis[("Redis cache")]
    Redis --> Redux["Redux state"]
    Redux --> UI["📊 Resume insights"]
```

### Step by step

1. The user selects a PDF resume.
2. The frontend requests a coin deduction and uploads the file.
3. The gateway validates the session and forwards the user ID.
4. The Resume Service extracts text from the PDF.
5. The Resume Agent sends the text to Groq through LangChain.
6. The service parses and normalizes the AI response.
7. MongoDB stores the analysis and Redis caches it.
8. Redux stores the result for the frontend.

The analysis can include:

- Resume score.
- Suggested role.
- Strengths and weaknesses.
- Missing skills.
- Recommendations.
- Extracted resume information.

> The current frontend requests **10 coins before analysis**. If analysis fails, the user can still be charged.

---

## 📝 Resume Builder Flow

```mermaid
flowchart LR
    Personal["1. Personal<br/>Information"]
    Summary["2. Professional<br/>Summary"]
    Skills["3. Skills"]
    Experience["4. Experience"]
    Projects["5. Projects"]
    Education["6. Education"]
    Preview["📄 Resume Preview"]
    Coins["Coin deduction request"]
    PDF["🖨️ Browser print / PDF"]

    Personal --> Summary --> Skills --> Experience --> Projects --> Education
    Education --> Preview --> Coins --> PDF
```

The form uses local React state, and `react-to-print` opens the browser print dialog.

> Builder data is currently not persisted in the backend. Downloading requests a 10-coin deduction before the print dialog opens.

---

## 🤖 AI Interview Flow

```mermaid
flowchart TD
    Start(["Start interview"]) --> Setup["Choose role and interview type"]
    Setup --> Resume{"Use resume context?"}

    Resume -->|"Yes"| ResumeData["Provide saved resume analysis"]
    Resume -->|"No"| Create["Create interview"]
    ResumeData --> Create

    Create --> Generate["Generate and save question set"]
    Generate --> Question["Show current question"]
    Question --> Answer["User types, speaks, or adds code"]
    Answer --> Submit["Submit answer"]
    Submit --> Feedback["Generate feedback"]

    Feedback --> Last{"Last question?"}
    Last -->|"No"| Next["Return next saved question"]
    Next --> Question
    Last -->|"Yes"| Summary["Generate final summary"]
    Summary --> Report["Display interview report"]
    Report --> Dashboard["Update dashboard analytics"]
```

### Interview-room capabilities

- HR and technical interview modes.
- Optional resume-based personalization.
- AI avatar and browser speech synthesis.
- Browser speech recognition where supported.
- Webcam preview.
- Written answers and Monaco code editor.
- Client-side countdown and automatic submission.
- Per-answer feedback and final report.

> Speech, microphone, and camera behavior depend on browser support and permissions. The timer is currently client-side and is not enforced by the backend.

---

## 🧠 Interview LangGraph Workflow

The Interview Service uses three AI nodes:

1. **Interview Agent** — generates a question set.
2. **Feedback Agent** — evaluates the current answer.
3. **Summary Agent** — creates the final report after the last answer.

```mermaid
flowchart TD
    UI["🌐 Frontend<br/>Start interview / submit answer"]
    Controller["⚙️ Interview Controller<br/>graph.invoke(state)"]
    Router{"LangGraph router<br/>state.action"}

    UI --> Controller --> Router

    Router -->|"action = start"| InterviewNode["Interview Node"]
    InterviewNode --> InterviewAgent["Interview Agent<br/>HR or technical prompt"]
    InterviewAgent --> QuestionLLM["Groq LLM"]
    QuestionLLM --> QuestionJSON["Question set JSON"]
    QuestionJSON --> StartEnd(["Graph END"])
    StartEnd --> SaveQuestions["Controller saves interview<br/>and returns first question"]

    Router -->|"action = feedback"| FeedbackNode["Feedback Node"]
    FeedbackNode --> FeedbackAgent["Feedback Agent<br/>Evaluation prompt"]
    FeedbackAgent --> FeedbackLLM["Groq LLM"]
    FeedbackLLM --> FeedbackJSON["Feedback JSON"]

    FeedbackJSON --> Completed{"Is this the last answer?"}

    Completed -->|"No"| FeedbackEnd(["Graph END"])
    FeedbackEnd --> NextQuestion["Controller saves feedback<br/>and returns next question"]

    Completed -->|"Yes"| SummaryNode["Summary Node"]
    SummaryNode --> SummaryAgent["Summary Agent"]
    SummaryAgent --> SummaryLLM["Groq LLM"]
    SummaryLLM --> ReportJSON["Final report JSON"]
    ReportJSON --> SummaryEnd(["Graph END"])
    SummaryEnd --> SaveReport["Controller saves completed interview"]

    classDef node fill:#f5f3ff,stroke:#8b5cf6,color:#2e1065;
    classDef llm fill:#fff1f2,stroke:#fb7185,color:#881337;
    classDef output fill:#ecfdf5,stroke:#10b981,color:#064e3b;
    classDef decision fill:#eef2ff,stroke:#6366f1,color:#1e1b4b;

    class InterviewNode,InterviewAgent,FeedbackNode,FeedbackAgent,SummaryNode,SummaryAgent node;
    class QuestionLLM,FeedbackLLM,SummaryLLM llm;
    class QuestionJSON,FeedbackJSON,ReportJSON,SaveQuestions,NextQuestion,SaveReport output;
    class Router,Completed decision;
```

**Implementation detail:** question generation and answer feedback use separate graph invocations. The first invocation generates a set of questions. Later requests evaluate answers to those saved questions.

### Interview report data

The interview document stores:

- User ID, role, type, and status.
- Current question index.
- Questions, answers, timers, difficulty, and feedback.
- Final score and summary.
- Strengths, weaknesses, and recommendations.

---

## 📊 Dashboard Analytics

```mermaid
flowchart TD
    Dashboard["Dashboard opens"] --> Request["GET /api/interview/all"]
    Request --> RedisCheck{"Cached analytics<br/>available?"}

    RedisCheck -->|"Yes"| Cached["Return Redis data"]
    RedisCheck -->|"No"| Mongo["Read interviews from MongoDB"]

    Mongo --> Filter["Separate completed interviews"]
    Filter --> Stats["Calculate totals and average score"]
    Filter --> Radar["Calculate technical / HR feedback averages"]
    Stats --> Store["Cache response in Redis"]
    Radar --> Store
    Store --> Response["Return dashboard data"]
    Cached --> Response
    Response --> Charts["Display stat cards and radar charts"]
```

> The current backend counts generated questions across interviews, including unanswered questions. The dashboard label “Questions Solved” should be changed or the calculation corrected.

---

## 🗺️ Roadmap Generation Flow

```mermaid
flowchart TD
    UserInput["Enter target role and package"] --> Resume{"Use resume?"}
    Resume -->|"Yes"| Context["Include resume context"]
    Resume -->|"No"| Charge["Request coin deduction"]
    Context --> Charge

    Charge --> Gateway["Gateway session check"]
    Gateway --> Controller["Roadmap Controller"]
    Controller --> Graph["Roadmap LangGraph"]
    Graph --> Save["Save roadmap in MongoDB"]
    Save --> Cache["Cache roadmap in Redis"]
    Cache --> Result["Display roadmap and modules"]
    Result --> History["Reopen saved roadmap from history"]
```

> The frontend currently requests **20 coins before generation**. A failed generation can still leave the user charged.

---

## 🧠 Roadmap LangGraph Workflow

The Roadmap Service uses two sequential nodes:

1. **Roadmap Agent** — generates the learning path.
2. **Resource Agent** — enriches modules with article and video suggestions.

```mermaid
flowchart TD
    UI["🌐 Frontend<br/>Role + package + optional resume"]
    Controller["⚙️ Roadmap Controller<br/>graph.invoke(state)"]
    Start(["LangGraph START"])

    UI --> Controller --> Start
    Start --> RoadmapNode["🗺️ Roadmap Agent"]
    RoadmapNode --> Prompt["Build prompt using role,<br/>package, and resume context"]
    Prompt --> RoadmapLLM["Groq LLM"]
    RoadmapLLM --> RoadmapJSON["Roadmap JSON<br/>Title, level, duration, modules"]

    RoadmapJSON --> ResourceNode["📚 Resource Agent"]

    ResourceNode --> DocsLLM["Groq suggests article links"]
    ResourceNode --> YouTube["YouTube Data API<br/>searches for tutorials"]

    DocsLLM --> Merge["Attach resources to modules"]
    YouTube --> Merge

    Merge --> End(["LangGraph END"])
    End --> Save["Controller saves roadmap in MongoDB"]
    Save --> Cache["Cache roadmap in Redis"]
    Cache --> Frontend["Display modules and history"]

    classDef node fill:#f5f3ff,stroke:#8b5cf6,color:#2e1065;
    classDef external fill:#fff1f2,stroke:#fb7185,color:#881337;
    classDef output fill:#ecfdf5,stroke:#10b981,color:#064e3b;

    class RoadmapNode,Prompt,ResourceNode,Merge node;
    class RoadmapLLM,DocsLLM,YouTube external;
    class RoadmapJSON,Save,Cache,Frontend output;
```

Each module can include a title, description, difficulty, duration, article URL, and YouTube URL.

> AI-suggested links are not guaranteed to be correct or official and should be checked.

---

## 💳 Billing and Interview Coins

```mermaid
sequenceDiagram
    actor User
    participant UI as Frontend
    participant Billing as Billing Service
    participant Razorpay
    participant Auth as Auth Service

    User->>UI: Choose Starter pack
    UI->>Billing: POST /api/billing/create
    Billing->>Razorpay: Create order
    Razorpay-->>Billing: Order details
    Billing-->>UI: Order

    UI->>Razorpay: Open checkout
    Razorpay-->>UI: Payment result

    UI->>Billing: POST /api/billing/verify
    Billing-->>UI: Verification response

    UI->>Auth: POST /api/auth/add-coins
    Auth-->>UI: Updated balance
```

Current plan configuration:

| Plan | Price | Coins |
| --- | ---: | ---: |
| Free | Free | 150 initial coins |
| Starter | ₹199 | 300 coins |

### ⚠️ Billing security

**Do not enable real purchases yet.**

The current `/api/auth/add-coins` endpoint accepts a client-supplied amount without proving that it corresponds to a verified payment. Verification and coin crediting are separate requests.

Before production:

- Determine prices and coin amounts on the server.
- Verify payment ownership and expected order details.
- Credit coins through a trusted backend payment workflow.
- Prevent duplicate credits on retries.
- Test successful, failed, cancelled, and repeated payments.

---

## 📁 Project Structure

```text
FresherAI/
├── README.md
├── backend/
│   ├── docker-compose.yml
│   ├── package.json
│   ├── shared/
│   │   └── redis/
│   ├── gateway/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── utils/
│   │   ├── Dockerfile
│   │   └── index.js
│   └── services/
│       ├── auth/
│       ├── resume/
│       ├── interview/
│       │   ├── agents/
│       │   ├── graph/
│       │   ├── prompts/
│       │   ├── controllers/
│       │   ├── models/
│       │   └── routes/
│       ├── roadmap/
│       │   ├── agents/
│       │   ├── configs/
│       │   ├── graph/
│       │   ├── controllers/
│       │   ├── models/
│       │   └── routes/
│       └── billing/
└── frontend/
    ├── public/
    ├── src/
    │   ├── apis/
    │   ├── assets/
    │   ├── components/
    │   │   ├── interview/
    │   │   ├── resume/
    │   │   └── roadmap/
    │   ├── pages/
    │   ├── redux/
    │   ├── utils/
    │   ├── App.jsx
    │   └── main.jsx
    └── package.json
```

---

## 🛠️ Tech Stack

| Area | Technologies |
| --- | --- |
| Frontend | React, Vite, React Router, Redux Toolkit |
| Styling | Tailwind CSS, Motion, React Icons |
| Charts and editor | Recharts, Monaco Editor, React Circular Progressbar |
| Backend | Node.js, Express, express-http-proxy |
| Database and cache | MongoDB, Mongoose, Redis |
| AI | Groq, LangChain, LangGraph |
| Authentication | Firebase Authentication, Firebase Admin |
| Resume processing | Multer, pdf-parse, react-to-print |
| Learning resources | YouTube Data API |
| Payments | Razorpay, integration in progress |
| Containers | Docker, Docker Compose |

---

## 🌐 Frontend Routes

| Route | Purpose |
| --- | --- |
| `/` | Landing page and sign-in |
| `/dashboard` | Dashboard and interview analytics |
| `/scorer` | Resume upload and analysis |
| `/resume` | Resume Builder and preview |
| `/interview` | Interview setup |
| `/interview/:id` | Interview room |
| `/interview/:id/report` | Completed interview report |
| `/roadmap` | Roadmap generation and history |
| `/billing` | Interview-coin pricing |

All routes except the landing page are protected by the frontend's current-user check.

---

## 🔌 API Endpoints

All endpoints below are accessed through the API Gateway.

### Authentication

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `POST` | `/api/auth/login` | Verify Firebase token and create session |
| `GET` | `/api/auth/logout` | Delete session and clear cookie |
| `GET` | `/api/me` | Return current session user |
| `POST` | `/api/auth/user-coins` | Request coin deduction |
| `POST` | `/api/auth/add-coins` | Add client-supplied coins; not production-safe |

### Resume

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `POST` | `/api/resume/upload` | Upload and analyze PDF |
| `GET` | `/api/resume/get-resume` | Retrieve saved analysis |

PDF upload field name: `resume`.

### Interview

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `POST` | `/api/interview/start` | Generate questions and create interview |
| `POST` | `/api/interview/answer` | Submit answer and receive feedback |
| `GET` | `/api/interview/all` | Retrieve history and analytics |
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
| `POST` | `/api/roadmap/generate` | Generate and save roadmap |
| `GET` | `/api/roadmap/all` | List user-owned roadmaps |
| `GET` | `/api/roadmap/:id` | Retrieve one user-owned roadmap |

Example:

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
| `POST` | `/api/billing/create` | Create Razorpay order |
| `POST` | `/api/billing/verify` | Verify payment signature |

---

## 🚀 Getting Started

### Prerequisites

- Node.js 22.
- npm.
- MongoDB.
- Redis.
- Firebase project and Admin credentials.
- Groq API key.
- YouTube Data API key for roadmap video search.
- Razorpay test credentials for billing development.
- Docker and Docker Compose if using containers.

### 1. Install dependencies

Install shared backend dependencies:

```bash
cd backend
npm ci
```

Install gateway dependencies:

```bash
cd gateway
npm ci
```

Run `npm ci` in each service directory:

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

> Some frontend files import `framer-motion`, while the current frontend manifest lists `motion`. Align the dependency and imports before building.

### 2. Configure environment variables

The examples below use the direct Node.js default ports.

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

Provide your Firebase Admin credential at that path for local development. Never commit or share it.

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

The Firebase client configuration in `frontend/src/utils/firebase.js` also contains project-specific values. Configure them for your Firebase project.

**Never put Firebase Admin credentials, database passwords, Groq keys, or Razorpay secrets in frontend `VITE_` variables.**

### 3. Start Redis

From `backend/`:

```bash
docker compose up -d redis
```

The current Compose file starts Redis only.

### 4. Start backend services

Open a separate terminal for each service and run `npm run dev` in:

```text
backend/services/auth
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

### Direct Node.js default ports

| Component | Port |
| --- | ---: |
| Frontend | `5173` |
| Gateway | `6000` |
| Auth | `6001` |
| Resume | `8003` |
| Interview | `6003` |
| Roadmap | `6004` |
| Billing | `6005` |
| Redis | `6379` |

---

## 🐳 Docker

Each backend component has a Dockerfile. Use `backend/` as the build context.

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

| Component | Container port |
| --- | ---: |
| Gateway | `8000` |
| Auth | `8001` |
| Resume | `8002` |
| Interview | `8003` |
| Roadmap | `8004` |
| Billing | `8005` |

### Docker notes

- Dockerfile ports differ from some direct Node.js defaults.
- `backend/.dockerignore` excludes `.env`, `node_modules`, uploads, and Firebase service-account JSON.
- Supply environment variables and secrets at runtime.
- The Auth container currently needs Firebase JSON at `/app/services/auth/serviceAccountKey.json`.
- `localhost` inside a container refers to that container; use suitable network hostnames for other services.
- Docker `--env-file` can pass surrounding quotes literally; use Docker-compatible values.
- The current Compose configuration starts Redis only.
- Never push images containing `.env` files or private credentials.

---

## 🚧 Known Limitations and Next Steps

### Security and billing

- Secure payment-linked coin crediting.
- Add payment ownership checks and idempotent processing.
- Move coin pricing and deduction decisions to trusted backend logic.
- Handle failed AI operations without unfair charges.
- Correct cookie option names and test deployment settings.
- Prevent direct untrusted access to internal services.

### Reliability

- Validate user input and AI-generated responses.
- Add automated API and end-to-end tests.
- Test malformed PDFs and failed uploads.
- Improve temporary upload handling.
- Test Redis cache invalidation and failure handling.
- Verify suggested learning-resource links.

### Product

- Persist Resume Builder data.
- Test interview timer expiry and interrupted-interview recovery.
- Correct dashboard question-count behavior.
- Test report and resume printing with long content.
- Align Motion imports with installed dependencies.

### Deployment

- Build and verify container images.
- Configure service networking and runtime secrets.
- Test Firebase, CORS, MongoDB, Redis, and gateway URLs in the deployment environment.

---

## 🎯 Project Vision

FresherAI aims to bring resume preparation, realistic interview practice, performance feedback, and personalized learning paths together in one accessible platform.

<p align="center">
  <strong>🚀 Building smarter interview preparation, one feature at a time.</strong>
</p>