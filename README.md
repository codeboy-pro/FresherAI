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

**FresherAI** is an AI-powered career preparation platform designed to help students, freshers, and job seekers prepare for job opportunities.

The platform brings together:

- 📄 Resume building.
- 🎯 AI-powered resume scoring.
- 🤖 HR and technical mock interviews.
- 📊 Performance reports and dashboard analytics.
- 🗺️ Personalized learning roadmaps.
- 💳 Interview-coin management and a billing interface.

FresherAI uses a React frontend connected to an Express API Gateway. The gateway forwards requests to separate services for authentication, resume analysis, interviews, roadmaps, and billing.

> 🚧 **Development status:** FresherAI is under active development. Core workflows are implemented, but security hardening, billing safety, validation, and end-to-end testing are still required. Billing should not be enabled for real purchases until payment-linked coin crediting is secured.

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

### 🔐 Authentication and User Management

- Google sign-in using Firebase Authentication.
- Firebase ID-token verification through Firebase Admin.
- MongoDB user records.
- Redis-backed sessions.
- User profile and interview-coin balance.
- Protected application routes.

### 📄 AI Resume Scorer

- PDF selection and drag-and-drop upload.
- PDF text extraction.
- AI-generated resume score.
- Strengths, weaknesses, missing skills, suggested role, and recommendations.
- MongoDB persistence and Redis caching.
- Resume re-upload while retaining the previous result until a replacement succeeds.

### 📝 Resume Builder

- Six-step resume-building workflow.
- Personal information, summary, skills, experience, projects, and education.
- Responsive ATS-style preview.
- Browser print-to-PDF support.
- Coin deduction request before downloading.

### 🤖 AI Mock Interviews

- HR and technical interview modes.
- Role-based and optional resume-based question generation.
- AI-generated questions, difficulty, and timers.
- Written answers and browser speech recognition.
- Webcam preview and AI avatar.
- Monaco code editor for coding answers.
- Per-answer feedback and final performance report.

### 📊 Dashboard

- Total interviews.
- Total generated questions.
- Completed interviews.
- Average score for completed interviews.
- Technical and HR performance charts.

### 🗺️ Roadmap Builder

- Generate a learning path using a target role and target package.
- Optional resume-based context.
- Learning modules with difficulty, duration, and description.
- Suggested article and YouTube links.
- Roadmap history.

### 💳 Billing — In Progress

- Free and Starter coin-pack UI.
- Razorpay checkout.
- Order creation and payment-signature verification routes.
- Coin-credit request after verification.

> ⚠️ Payment-linked coin crediting is not yet secure. Real purchases should remain disabled until the billing flow is hardened.

---

## 🏗️ System Architecture

```text
                          ┌─────────────────────────────┐
                          │       React Frontend        │
                          │  Vite + Tailwind + Motion   │
                          └──────────────┬──────────────┘
                                         │
                           HTTP requests + session cookie
                                         │
                                         ▼
                          ┌─────────────────────────────┐
                          │        API Gateway          │
                          │ Express + Auth Middleware   │
                          └──────────────┬──────────────┘
                                         │
          ┌────────────────┬─────────────┼─────────────┬────────────────┐
          │                │             │             │                │
          ▼                ▼             ▼             ▼                ▼
  ┌──────────────┐ ┌──────────────┐ ┌────────────┐ ┌─────────────┐ ┌─────────────┐
  │ Auth Service │ │ Resume       │ │ Interview  │ │ Roadmap     │ │ Billing     │
  │              │ │ Service      │ │ Service    │ │ Service     │ │ Service     │
  └──────┬───────┘ └──────┬───────┘ └─────┬──────┘ └──────┬──────┘ └──────┬──────┘
         │                │               │               │               │
         ▼                ▼               ▼               ▼               ▼
  Firebase Auth     PDF Extraction    LangGraph       LangGraph       Razorpay
  MongoDB           Groq LLM          Groq LLM        Groq LLM        MongoDB
  Redis Sessions    MongoDB           MongoDB         YouTube API
                    Redis Cache       Redis Cache     MongoDB + Redis
```

### Service responsibilities

| Component | Responsibility |
| --- | --- |
| **Frontend** | User interface, forms, route protection, interview interactions, charts |
| **API Gateway** | Request routing, CORS, session checks, user-ID forwarding |
| **Auth Service** | Firebase verification, user records, sessions, coin endpoints |
| **Resume Service** | PDF extraction, AI resume analysis, result storage |
| **Interview Service** | Question generation, feedback, reports, interview analytics |
| **Roadmap Service** | Roadmap generation, learning resources, history |
| **Billing Service** | Razorpay order creation and payment-signature verification |
| **MongoDB** | Persistent user, resume, interview, roadmap, and billing records |
| **Redis** | Sessions and cached application data |

The gateway authenticates Resume, Interview, Roadmap, and Billing requests, then forwards the authenticated user ID as `x-user-id`.

> Internal services trust this forwarded header. Production deployment must prevent untrusted users from bypassing the gateway and directly supplying their own user ID.

---

## 🧭 Application Flow

```text
                    ┌────────────────────┐
                    │  User opens site   │
                    └─────────┬──────────┘
                              │
                              ▼
                    ┌────────────────────┐
                    │  Google sign-in    │
                    │  Firebase Auth     │
                    └─────────┬──────────┘
                              │
                              ▼
                    ┌────────────────────┐
                    │     Dashboard      │
                    └─────────┬──────────┘
                              │
       ┌──────────────────────┼─────────────────────┐
       │                      │                     │
       ▼                      ▼                     ▼
┌──────────────┐     ┌─────────────────┐    ┌────────────────┐
│ Resume tools │     │ AI Interview    │    │ Roadmap Builder│
├──────────────┤     ├─────────────────┤    ├────────────────┤
│ Build resume │     │ Choose role     │    │ Choose role    │
│ Score resume │     │ Answer questions│    │ Generate path  │
│ View feedback│     │ View report     │    │ View modules   │
└──────────────┘     └────────┬────────┘    └────────────────┘
                              │
                              ▼
                    ┌────────────────────┐
                    │ Dashboard analytics│
                    └────────────────────┘
```

---

## 🔐 Authentication Flow

```text
┌────────────────────┐
│ User clicks Google │
│ sign-in            │
└─────────┬──────────┘
          │
          ▼
┌────────────────────┐
│ Firebase sign-in   │
│ returns ID token   │
└─────────┬──────────┘
          │
          ▼
┌─────────────────────────┐
│ POST /api/auth/login    │
│ through API Gateway     │
└─────────┬───────────────┘
          │
          ▼
┌─────────────────────────┐
│ Auth Service verifies   │
│ token with Firebase     │
└─────────┬───────────────┘
          │
          ▼
┌─────────────────────────┐
│ Find or create user     │
│ in MongoDB              │
└─────────┬───────────────┘
          │
          ▼
┌─────────────────────────┐
│ Create Redis session    │
│ and return cookie       │
└─────────┬───────────────┘
          │
          ▼
┌─────────────────────────┐
│ Frontend calls /api/me  │
│ to restore the session  │
└─────────────────────────┘
```

> The current cookie options require correction: Express expects `httpOnly` and `sameSite`, while the current code uses lowercase option names. Local HTTP and deployed HTTPS settings also need to be tested.

---

## 📄 Resume Scorer Flow

```text
┌────────────────────────────┐
│ User selects a PDF resume  │
└─────────────┬──────────────┘
              │
              ▼
┌────────────────────────────┐
│ Frontend requests coin     │
│ deduction and uploads PDF  │
└─────────────┬──────────────┘
              │
              ▼
┌────────────────────────────┐
│ Gateway checks session and │
│ forwards authenticated ID  │
└─────────────┬──────────────┘
              │
              ▼
┌────────────────────────────┐
│ Resume Service extracts    │
│ text from the PDF          │
└─────────────┬──────────────┘
              │
              ▼
┌────────────────────────────┐
│ Resume Agent sends text    │
│ to Groq via LangChain      │
└─────────────┬──────────────┘
              │
              ▼
┌────────────────────────────┐
│ Parse and normalize        │
│ AI-generated JSON          │
└─────────────┬──────────────┘
              │
              ▼
┌────────────────────────────┐
│ Save in MongoDB and        │
│ cache result in Redis      │
└─────────────┬──────────────┘
              │
              ▼
┌────────────────────────────┐
│ Redux stores result and    │
│ frontend displays insights │
└────────────────────────────┘
```

The analysis can include:

- Resume score.
- Suggested role.
- Strengths and weaknesses.
- Missing skills.
- Recommendations.
- Extracted resume details.

> The frontend currently requests a **10-coin deduction before analysis**. A failed analysis can still leave the user charged.

---

## 📝 Resume Builder Flow

```text
┌─────────────────────────┐
│ 1. Personal information │
└────────────┬────────────┘
             ▼
┌─────────────────────────┐
│ 2. Professional summary│
└────────────┬────────────┘
             ▼
┌─────────────────────────┐
│ 3. Skills               │
└────────────┬────────────┘
             ▼
┌─────────────────────────┐
│ 4. Experience           │
└────────────┬────────────┘
             ▼
┌─────────────────────────┐
│ 5. Projects             │
└────────────┬────────────┘
             ▼
┌─────────────────────────┐
│ 6. Education            │
└────────────┬────────────┘
             ▼
┌─────────────────────────┐
│ ATS-style preview       │
└────────────┬────────────┘
             ▼
┌─────────────────────────┐
│ Coin deduction request  │
│ and browser print to PDF│
└─────────────────────────┘
```

Builder data is currently stored in local React state and is not saved to the backend.

---

## 🤖 AI Interview Flow

### User-facing interview journey

```text
┌─────────────────────────────┐
│ Select role and interview   │
│ type: HR or Technical       │
└──────────────┬──────────────┘
               │
               ▼
┌─────────────────────────────┐
│ Optionally provide resume   │
│ context                     │
└──────────────┬──────────────┘
               │
               ▼
┌─────────────────────────────┐
│ Start interview             │
│ POST /api/interview/start   │
└──────────────┬──────────────┘
               │
               ▼
┌─────────────────────────────┐
│ Backend generates and      │
│ stores a question set       │
└──────────────┬──────────────┘
               │
               ▼
┌─────────────────────────────┐
│ User answers current        │
│ question                    │
└──────────────┬──────────────┘
               │
               ▼
┌─────────────────────────────┐
│ POST /api/interview/answer  │
│ and receive AI feedback     │
└──────────────┬──────────────┘
               │
               ▼
       ┌─────────────────┐
       │ Last question?  │
       └───────┬─────────┘
               │
       ┌───────┴────────┐
       │                │
      No               Yes
       │                │
       ▼                ▼
┌───────────────┐ ┌────────────────────┐
│ Show next     │ │ Generate final     │
│ saved question│ │ performance report │
└───────┬───────┘ └─────────┬──────────┘
        │                    │
        └──► Repeat          ▼
                    ┌────────────────────┐
                    │ View report and    │
                    │ dashboard analytics│
                    └────────────────────┘
```

### Interview room

The frontend supports:

- Written answers.
- Browser speech recognition when supported.
- Browser speech synthesis.
- Webcam preview.
- AI avatar video.
- Countdown timer and client-side automatic submission.
- Monaco code editor.

Browser support and permissions vary. The timer is currently client-side and is not enforced by the backend.

---

## 🧠 Interview LangGraph Workflow

The Interview Service uses a LangGraph state graph with three nodes:

1. **Interview Agent** — generates the question set.
2. **Feedback Agent** — evaluates a submitted answer.
3. **Summary Agent** — generates the final report after the last answer.

```text
                     ┌──────────────────────────────┐
                     │       Frontend request       │
                     │ Start interview / answer     │
                     └──────────────┬───────────────┘
                                    │
                                    ▼
                     ┌──────────────────────────────┐
                     │     Interview Controller     │
                     │     graph.invoke(state)      │
                     └──────────────┬───────────────┘
                                    │
                                    ▼
                     ┌──────────────────────────────┐
                     │       LangGraph Router       │
                     │       Read state.action      │
                     └──────────────┬───────────────┘
                                    │
              ┌─────────────────────┴─────────────────────┐
              │                                           │
              ▼                                           ▼
    ┌────────────────────┐                    ┌────────────────────┐
    │ action = "start"   │                    │ action = "feedback"│
    └─────────┬──────────┘                    └─────────┬──────────┘
              │                                         │
              ▼                                         ▼
    ┌────────────────────┐                    ┌────────────────────┐
    │ Interview Node     │                    │ Feedback Node      │
    └─────────┬──────────┘                    └─────────┬──────────┘
              │                                         │
              ▼                                         ▼
    ┌────────────────────┐                    ┌────────────────────┐
    │ Interview Agent    │                    │ Feedback Agent     │
    │ HR / technical     │                    │ Answer evaluation  │
    │ question prompt    │                    │ prompt             │
    └─────────┬──────────┘                    └─────────┬──────────┘
              │                                         │
              ▼                                         ▼
    ┌────────────────────┐                    ┌────────────────────┐
    │ Groq LLM           │                    │ Groq LLM           │
    └─────────┬──────────┘                    └─────────┬──────────┘
              │                                         │
              ▼                                         ▼
    ┌────────────────────┐                    ┌────────────────────┐
    │ Question set JSON  │                    │ Feedback JSON      │
    └─────────┬──────────┘                    └─────────┬──────────┘
              │                                         │
              ▼                                         ▼
    ┌────────────────────┐                    ┌────────────────────┐
    │ Graph ends         │                    │ Last answer?       │
    └─────────┬──────────┘                    └─────────┬──────────┘
              │                                         │
              ▼                              ┌───────────┴───────────┐
    ┌────────────────────┐                   │                       │
    │ Controller saves   │                  No                      Yes
    │ question set       │                   │                       │
    └────────────────────┘                   ▼                       ▼
                                    ┌────────────────┐    ┌──────────────────┐
                                    │ Graph ends     │    │ Summary Node     │
                                    │ Return feedback│    └────────┬─────────┘
                                    │ + next question│             │
                                    └────────────────┘             ▼
                                                        ┌──────────────────┐
                                                        │ Summary Agent    │
                                                        │ + Groq LLM       │
                                                        └────────┬─────────┘
                                                                 │
                                                                 ▼
                                                        ┌──────────────────┐
                                                        │ Final report JSON│
                                                        └────────┬─────────┘
                                                                 │
                                                                 ▼
                                                        ┌──────────────────┐
                                                        │ Save completed   │
                                                        │ interview        │
                                                        └──────────────────┘
```

**Implementation detail:** question generation and answer feedback happen in separate graph invocations. The initial invocation generates a set of questions; subsequent answer submissions evaluate the current saved question.

### Final report can include

- Overall score.
- Interview summary.
- Strengths.
- Weaknesses.
- Recommendations.
- Per-question answers and feedback.

---

## 📊 Dashboard Analytics

```text
┌───────────────────────────┐
│ GET /api/interview/all    │
└─────────────┬─────────────┘
              │
              ▼
┌───────────────────────────┐
│ Check user analytics      │
│ cache in Redis            │
└─────────────┬─────────────┘
              │
      ┌───────┴────────┐
      │                │
   Cache hit        Cache miss
      │                │
      ▼                ▼
┌─────────────┐  ┌──────────────────────┐
│ Return      │  │ Read interviews from │
│ cached data │  │ MongoDB              │
└─────────────┘  └──────────┬───────────┘
                            │
                            ▼
                 ┌──────────────────────┐
                 │ Calculate totals and │
                 │ HR/technical metrics │
                 └──────────┬───────────┘
                            │
                            ▼
                 ┌──────────────────────┐
                 │ Cache and return     │
                 │ dashboard data       │
                 └──────────────────────┘
```

> The current backend counts generated questions across interviews, including unanswered questions. The dashboard label “Questions Solved” should be corrected or the calculation changed.

---

## 🗺️ Roadmap Generation Flow

```text
┌─────────────────────────────┐
│ User enters target role     │
│ and target package          │
└──────────────┬──────────────┘
               │
               ▼
┌─────────────────────────────┐
│ Optional resume context     │
└──────────────┬──────────────┘
               │
               ▼
┌─────────────────────────────┐
│ Frontend requests coin      │
│ deduction                   │
└──────────────┬──────────────┘
               │
               ▼
┌─────────────────────────────┐
│ POST /api/roadmap/generate  │
│ through authenticated       │
│ API Gateway                 │
└──────────────┬──────────────┘
               │
               ▼
┌─────────────────────────────┐
│ Roadmap Service invokes     │
│ the LangGraph workflow      │
└──────────────┬──────────────┘
               │
               ▼
┌─────────────────────────────┐
│ Generate roadmap modules    │
│ and suggested resources     │
└──────────────┬──────────────┘
               │
               ▼
┌─────────────────────────────┐
│ Save in MongoDB and cache   │
│ in Redis                    │
└──────────────┬──────────────┘
               │
               ▼
┌─────────────────────────────┐
│ Show roadmap overview,     │
│ modules, and history        │
└─────────────────────────────┘
```

> The frontend currently requests **20 coins before generation**. A failed request can still leave the user charged.

---

## 🧠 Roadmap LangGraph Workflow

Unlike the interview graph, the roadmap graph runs its nodes sequentially:

1. **Roadmap Agent** creates the learning modules.
2. **Resource Agent** adds article and YouTube suggestions.

```text
┌──────────────────────────────────────┐
│            Frontend UI               │
│ Role + package + optional resume     │
└──────────────────┬───────────────────┘
                   │
                   ▼
┌──────────────────────────────────────┐
│         Roadmap Controller           │
│          graph.invoke(state)         │
└──────────────────┬───────────────────┘
                   │
                   ▼
┌──────────────────────────────────────┐
│          LangGraph START             │
└──────────────────┬───────────────────┘
                   │
                   ▼
┌──────────────────────────────────────┐
│           Roadmap Agent              │
│ Builds prompt using role, package,   │
│ and optional resume information      │
└──────────────────┬───────────────────┘
                   │
                   ▼
┌──────────────────────────────────────┐
│              Groq LLM                │
│ Generates roadmap JSON and modules   │
└──────────────────┬───────────────────┘
                   │
                   ▼
┌──────────────────────────────────────┐
│           Resource Agent             │
│ Processes each generated module      │
└──────────────────┬───────────────────┘
                   │
        ┌──────────┴───────────┐
        │                      │
        ▼                      ▼
┌──────────────────┐  ┌────────────────────┐
│ Groq suggests    │  │ YouTube Data API   │
│ article links    │  │ searches for videos│
└────────┬─────────┘  └─────────┬──────────┘
         │                      │
         └──────────┬───────────┘
                    │
                    ▼
┌──────────────────────────────────────┐
│       Enriched roadmap JSON          │
│ Modules + article and video links    │
└──────────────────┬───────────────────┘
                   │
                   ▼
┌──────────────────────────────────────┐
│           LangGraph END              │
└──────────────────┬───────────────────┘
                   │
                   ▼
┌──────────────────────────────────────┐
│ Controller saves result in MongoDB   │
│ and uses Redis for caching           │
└──────────────────┬───────────────────┘
                   │
                   ▼
┌──────────────────────────────────────┐
│ Frontend displays expandable modules │
│ and saved roadmap history            │
└──────────────────────────────────────┘
```

Suggested article and video links should be checked before being treated as trusted resources.

---

## 💳 Billing and Interview Coins

### Current billing flow

```text
┌──────────────────────────┐
│ User chooses coin pack   │
└────────────┬─────────────┘
             ▼
┌──────────────────────────┐
│ Billing Service creates  │
│ a Razorpay order         │
└────────────┬─────────────┘
             ▼
┌──────────────────────────┐
│ Razorpay Checkout opens  │
└────────────┬─────────────┘
             ▼
┌──────────────────────────┐
│ Frontend requests        │
│ signature verification  │
└────────────┬─────────────┘
             ▼
┌──────────────────────────┐
│ Frontend separately      │
│ requests coin credit     │
└──────────────────────────┘
```

Current plan configuration:

- **Free:** 150 initial interview coins.
- **Starter:** ₹199 for 300 interview coins.

### ⚠️ Billing security

**Do not enable real purchases yet.**

The current `/api/auth/add-coins` endpoint accepts a client-supplied amount without proving that it corresponds to a verified payment. Payment verification and coin crediting are separate requests.

Before production:

- Determine plan prices and coin amounts on the server.
- Verify payment ownership and expected order details.
- Credit coins only through a trusted backend payment workflow.
- Prevent duplicate credits on retries.
- Test successful, failed, cancelled, and repeated payments.

---

## 📁 Project Structure

```text
FresherAI/
├── README.md
│
├── backend/
│   ├── docker-compose.yml
│   ├── package.json
│   │
│   ├── shared/
│   │   └── redis/
│   │       └── redis.js
│   │
│   ├── gateway/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── utils/
│   │   ├── Dockerfile
│   │   └── index.js
│   │
│   └── services/
│       ├── auth/
│       │   ├── configs/
│       │   ├── controllers/
│       │   ├── models/
│       │   ├── routes/
│       │   └── Dockerfile
│       │
│       ├── resume/
│       │   ├── agents/
│       │   ├── config/
│       │   ├── controllers/
│       │   ├── middleware/
│       │   ├── models/
│       │   ├── routes/
│       │   └── Dockerfile
│       │
│       ├── interview/
│       │   ├── agents/
│       │   ├── config/
│       │   ├── controllers/
│       │   ├── graph/
│       │   ├── models/
│       │   ├── prompts/
│       │   ├── routes/
│       │   └── Dockerfile
│       │
│       ├── roadmap/
│       │   ├── agents/
│       │   ├── configs/
│       │   ├── controllers/
│       │   ├── graph/
│       │   ├── models/
│       │   ├── routes/
│       │   └── Dockerfile
│       │
│       └── billing/
│           ├── config/
│           ├── controllers/
│           ├── modles/
│           ├── routes/
│           └── Dockerfile
│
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
| `POST` | `/api/resume/upload` | Upload and analyze a PDF |
| `GET` | `/api/resume/get-resume` | Retrieve saved resume analysis |

The upload field name is `resume`.

### Interview

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `POST` | `/api/interview/start` | Generate questions and create interview |
| `POST` | `/api/interview/answer` | Submit answer and receive feedback |
| `GET` | `/api/interview/all` | Retrieve history and analytics |
| `GET` | `/api/interview/:id` | Retrieve a user-owned interview |

Example:

```json
{
  "type": "technical",
  "role": "Frontend Developer",
  "useResume": false,
  "resume": {}
}
```

Answer request:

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
- Firebase project and Admin service-account credentials.
- Groq API key.
- YouTube Data API key for roadmap videos.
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

The following examples use the application's direct Node.js default ports.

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

Provide your Firebase Admin credential at that path for local development. Never commit or share this file.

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

### 4. Start the services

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

Open the Vite URL shown in your terminal, normally:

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

The gateway and all five services have Dockerfiles. Use `backend/` as the build context.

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

| Component | Port |
| --- | ---: |
| Gateway | `8000` |
| Auth | `8001` |
| Resume | `8002` |
| Interview | `8003` |
| Roadmap | `8004` |
| Billing | `8005` |

### Docker configuration notes

- The Dockerfile ports differ from some direct Node.js defaults.
- `backend/.dockerignore` excludes `.env`, `node_modules`, uploads, and Firebase service-account JSON.
- Supply environment variables and credentials at runtime.
- The Auth container currently needs its Firebase JSON at `/app/services/auth/serviceAccountKey.json`.
- `localhost` inside a container refers to that container. Use appropriate network hostnames for other services.
- Docker `--env-file` can pass surrounding quotes literally; use Docker-compatible environment values.
- The current Docker Compose configuration starts Redis only.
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
- Test Redis cache invalidation and failures.
- Verify suggested learning-resource links.

### Product

- Persist Resume Builder data.
- Test interview timer expiry and interrupted-interview recovery.
- Correct dashboard question-count behavior.
- Test report and resume printing with long content.
- Align Motion imports with the installed dependencies.

### Deployment

- Build and verify the container images.
- Configure service networking and runtime secrets.
- Test Firebase, CORS, MongoDB, Redis, and gateway URLs in the deployment environment.

---

## 🎯 Project Vision

FresherAI aims to bring resume preparation, interview practice, performance feedback, and personalized learning paths together in one accessible platform.

<p align="center">
  <strong>🚀 Building smarter interview preparation, one feature at a time.</strong>
</p>