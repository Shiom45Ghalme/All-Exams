# 📚 AllExams — Complete Project Guide
> *Everything explained in simple language, from scratch.*

---

## 🤔 What is AllExams?

**AllExams** is a website where students can:
- 📅 Track upcoming **competitive exams** (UPSC, JEE, NEET, MPSC, GATE, etc.)
- 🔔 **Subscribe** to exams to get reminders
- 📄 **Upload & store documents** (Aadhaar, marksheets, certificates) safely in the cloud
- 👤 Manage their **profile**

And **admins** (like you) can:
- ➕ Add new exams to the website
- ✅ Approve exams submitted by users
- 👥 Manage user accounts
- 📊 View dashboard stats

---

## 🏠 Simple Analogy

Think of this project like a **Post Office** 📮:

```
📬 POST OFFICE (AllExams)
├── 🧑 Counter Staff (Backend / Express Server) → takes your request, processes it
├── 🗄️ Filing Cabinet (MongoDB) → stores all details & records
├── ☁️ Warehouse (Supabase) → stores heavy parcels (PDF files, images)
└── 🪟 Shop Window (React Frontend) → what customers (users) actually see
```

---

## 🗺️ Project Map (Big Picture)

```
AllExams/
├── 🎨 client/        → Everything the USER sees (React website)
└── ⚙️  server/        → Everything happening BEHIND the scenes (Express API)
         └── MongoDB  → Database (text data)
         └── Supabase → Cloud storage (file uploads)
```

---

## 🧱 Part 1: The Two Halves of the Project

### 🎨 Half 1: Frontend (What you see)
The **client** folder is the actual website users open in their browser.

Built with:
| Tool | Simple Explanation |
|------|--------------------|
| **React** | Builds all the pages and buttons |
| **TypeScript** | Like JavaScript but with better error checking |
| **Vite** | Makes the website load super fast during development |
| **Tailwind CSS** | Makes everything look nice (colors, spacing, fonts) |
| **shadcn/ui** | Pre-made beautiful components (buttons, cards, forms) |
| **React Router** | Handles moving between pages (like Home → Exams → Profile) |
| **Zustand** | Remembers things like "who is logged in?" across all pages |
| **React Query** | Fetches data from the server and keeps it fresh |

---

### ⚙️ Half 2: Backend (What happens behind the scenes)
The **server** folder is a program running on port `5000`. Users never see this — it just receives requests and responds with data.

Built with:
| Tool | Simple Explanation |
|------|--------------------|
| **Express.js** | The main engine that listens to requests |
| **MongoDB** | Database where all text data is stored |
| **Mongoose** | Helps talk to MongoDB in JavaScript |
| **JWT** | Creates a "login token" (like a wristband at an event) |
| **bcryptjs** | Scrambles (hashes) passwords so they are unreadable |
| **Multer** | Handles file uploads from the user |
| **Supabase** | Cloud bucket where actual files (PDFs, images) are stored |

---

## 🔐 Part 2: How Login Works

```mermaid
sequenceDiagram
    participant U as 👤 You (User)
    participant W as 🌐 Website
    participant S as ⚙️ Server
    participant DB as 🗄️ MongoDB

    U->>W: Enter email & password → click Login
    W->>S: "Hey server, this person wants to login"
    S->>DB: "Find this email in the database"
    DB-->>S: Found! Here's their record
    S->>S: Check if password matches the stored hash ✅
    S-->>W: Here's a TOKEN (like a wristband) 🎫
    W->>W: Save token in browser memory
    W-->>U: Welcome! You are logged in 🎉

    Note over W,S: Every future request sends the token
    W->>S: "Give me the exam list" + 🎫 token
    S->>S: Check token → Valid? OK!
    S-->>W: Here are the exams ✅
```

### 🎫 What is a Token?
Think of it like a **wristband at a concert**:
- You show your ID once (login with password)
- You get a wristband (JWT token)
- For the rest of the day, you just show the wristband to get in anywhere
- The wristband **expires in 24 hours** — after that, you need to login again

---

## 🗄️ Part 3: The Database (MongoDB)

MongoDB stores data like **folders full of papers**. Each collection is like a filing drawer:

```
🗄️ MongoDB Database: "docucenter"
│
├── 📂 users          → all user accounts
├── 📂 exams          → all exam listings (UPSC, JEE, MPSC...)
├── 📂 documents      → metadata of uploaded files (NOT the files themselves!)
├── 📂 subscriptions  → which user subscribed to which exam
└── 📂 pendingexams   → exams submitted by users waiting for admin approval
```

### What one User looks like in MongoDB:
```json
{
  "name": "Rahul Sharma",
  "email": "rahul@gmail.com",
  "password": "$2b$12$HASHED...UNREADABLE",
  "role": "user",
  "verified": true,
  "lastLogin": "2026-11-19T13:00:00Z"
}
```

### What one Exam looks like in MongoDB:
```json
{
  "name": "MPSC State Service Exam 2026",
  "category": "Civil Services",
  "description": "Maharashtra government recruitment exam...",
  "registrationStartDate": "2026-01-10",
  "registrationEndDate": "2026-02-28",
  "examDate": "2026-05-10",
  "resultDate": "2026-09-15",
  "websiteUrl": "https://mpsc.gov.in/",
  "eligibility": "Degree holder, Age 19-38, Maharashtra domicile",
  "applicationFee": "General: ₹524",
  "isVerified": true,
  "status": "active"
}
```

---

## ☁️ Part 4: File Storage (Supabase)

We use **TWO separate places** for storage:

```
👤 User uploads resume.pdf
        ↓
⚙️ Server receives the file
        ↓
     ┌──────────────────────────────────┐
     │                                  │
     ▼                                  ▼
☁️ Supabase Storage              🗄️ MongoDB
  (actual PDF file saved here)   (only text details saved here)
  
  allexams/                        documents collection:
  └── documents/                   {
       └── userId123/                 documentName: "Resume",
            └── resume.pdf            url: "https://supabase.co/...",
                                      fileSize: 245890,
                                      userId: "userId123"
                                   }
```

**Simple rule:** Big heavy files → Supabase. Small text details → MongoDB.

### When a user opens their document:
```
User clicks "View" → Server looks up Supabase URL from MongoDB
                   → Redirects user directly to Supabase URL
                   → Supabase sends the PDF to user's browser ✅
```

---

## 🌐 Part 5: The API (How Frontend Talks to Backend)

The API is like a **menu at a restaurant** 🍽️. The frontend orders, the backend cooks and serves.

```
Frontend (Customer)     API Endpoint                Backend (Kitchen)
─────────────────────────────────────────────────────────────────────
"I want to login"  →   POST /api/auth/login      →  Check password, return token
"Show me exams"    →   GET  /api/exams            →  Fetch all exams from MongoDB
"Upload my file"   →   POST /api/documents/upload →  Save to Supabase + MongoDB
"Delete my doc"    →   DELETE /api/documents/:id  →  Remove from Supabase + MongoDB
"Get my profile"   →   GET  /api/auth/me          →  Return user details
```

### 🛡️ Protected vs Public Routes
| Type | Example | Who can access? |
|------|---------|----------------|
| **Public** | Login, Register | Anyone |
| **Protected** | View exams, Upload docs | Logged-in users only |
| **Admin only** | Add exam, Approve exam | Admin role only |

---

## 📄 Part 6: All the Pages

```mermaid
flowchart TD
    HOME[🏠 Home Page\nLanding page for new visitors]
    AUTH[🔐 Login / Register\nSign in or create account]
    DASH[📊 Dashboard\nYour personal overview]
    EXAMS[📅 Exams Page\nBrowse all exams]
    DETAIL[🔍 Exam Details\nFull info about one exam]
    PROFILE[👤 Profile\nEdit your info]
    DOCS[📄 Document Wallet\nYour uploaded files]
    NOTIF[🔔 Notifications\nExam reminders]
    ADMIN[🛡️ Admin Dashboard\nManage everything]

    HOME --> AUTH
    AUTH --> DASH
    DASH --> EXAMS
    DASH --> DOCS
    DASH --> NOTIF
    EXAMS --> DETAIL
    DETAIL --> |Subscribe Button| DASH
    DASH --> PROFILE
    AUTH --> |Admin login| ADMIN
```

---

## 🛡️ Part 7: Admin Features

When you log in as admin (`admin@docucenter.com`), you get a special **Admin Dashboard** with 3 tabs:

### Tab 1: Search New Exams
- Uses **SerpAPI** to search Google for new exams automatically
- Requires a SerpAPI key in Settings
- Saves time — no need to type exam details manually

### Tab 2: Add Manually ✅ (What you use)
- A form where you fill in all exam details
- Exam Date, Registration dates, Fees, Website, Eligibility etc.
- Instantly visible to all users once saved

### Tab 3: Pending Exams
- When regular users submit exams (via document processing)
- Admin reviews and either **Approves** ✅ or **Rejects** ❌
- Approved exams go live for all users

---

## 🔒 Part 8: Security (How the App Stays Safe)

```mermaid
flowchart LR
    REQ[📨 Incoming Request] --> RL[🚦 Rate Limiting\nMax 100 requests/15 min]
    RL --> CORS[🌍 CORS Check\nOnly allow localhost:8080]
    CORS --> HELM[🪖 Helmet\nSecurity headers]
    HELM --> JWT[🎫 JWT Check\nValid token?]
    JWT --> JOI[✅ Joi Validation\nCorrect data format?]
    JOI --> ROUTE[📍 Route Handler\nActual logic runs]
```

| Security Layer | What it does | Simple Example |
|---------------|-------------|----------------|
| **bcrypt** | Scrambles passwords | `admin123` → `$2b$12$GIBBERISH...` |
| **JWT** | Proves who you are | Like a wristband 🎫 |
| **Rate Limiting** | Blocks spam | Max 100 requests per 15 min |
| **CORS** | Blocks other websites | Only your frontend can talk to your server |
| **Helmet** | Sets security headers | Tells browsers "don't do dangerous things" |
| **Joi** | Validates inputs | "Email must have @ symbol" etc. |

---

## 🗂️ Part 9: Full Folder Structure Explained

```
AllExams/
│
├── 📁 client/                    ← React Website
│   └── src/
│       ├── 📁 pages/             ← Full pages (Exams.tsx, Dashboard.tsx...)
│       ├── 📁 components/        ← Reusable pieces (ExamCard, Navbar...)
│       │   ├── admin/            ← Admin-only components
│       │   ├── auth/             ← Login/Register form
│       │   ├── dashboard/        ← Dashboard widgets
│       │   └── ui/               ← Generic UI (Button, Card, Badge...)
│       ├── 📁 lib/
│       │   ├── stores/           ← Zustand (global memory: who's logged in, exams list)
│       │   ├── api.ts            ← All API calls in one place
│       │   └── types.ts          ← TypeScript types (what an Exam looks like in code)
│       └── App.tsx               ← Main app, sets up all routes
│
└── 📁 server/                    ← Express Backend
    ├── 📁 routes/                ← API endpoints
    │   ├── auth.js               ← /api/auth/* (login, register, logout)
    │   ├── exams.js              ← /api/exams/* (get, create, update, delete)
    │   ├── documents.js          ← /api/documents/* (upload, view, delete) → Supabase
    │   ├── users.js              ← /api/users/* (profile, settings)
    │   └── admin.js              ← /api/admin/* (stats, approve exams)
    ├── 📁 models/                ← MongoDB schemas
    │   ├── User.js               ← User structure
    │   ├── Exam.js               ← Exam structure
    │   ├── Document.js           ← Document metadata structure
    │   └── Subscription.js       ← Subscription structure
    ├── 📁 middleware/
    │   └── auth.js               ← Checks JWT token on every protected request
    ├── 📁 scripts/
    │   ├── seedDatabase.js       ← Creates admin account + sample exams
    │   └── updateExamDates.js    ← Updates all exam dates (we ran this today!)
    ├── .env                      ← Secret keys (MongoDB, Supabase, JWT)
    └── index.js                  ← Server start point
```

---

## 🚀 Part 10: How to Run the Project

### You need 3 things running at the same time:

```
Terminal 1          Terminal 2          Background
──────────          ──────────          ──────────
MongoDB             Backend             Frontend
(auto-start)        cd server           cd client
                    npm run dev         npm run dev
                    Port: 5000          Port: 8080
```

### Then open: `http://localhost:8080`

---

## 📊 Part 11: All the Exams Currently in Database

| # | Exam | Category | Exam Date |
|---|------|----------|-----------|
| 1 | UPSC Civil Services 2026 | Civil Services | Jun 14, 2026 |
| 2 | JEE Main 2026 (Session 1) | Engineering | Feb 15, 2026 |
| 3 | NEET UG 2026 | Medical | May 3, 2026 |
| 4 | SSC CGL 2026 | Civil Services | Apr 20, 2026 |
| 5 | IBPS PO 2026 | Banking | Oct 25, 2026 |
| 6 | RRB NTPC 2026 | Railways | Apr 10, 2026 |
| 7 | GATE 2026 | Engineering | Feb 7, 2026 |
| 8 | CAT 2026 | Management | Nov 29, 2026 |
| 9 | **MPSC State Service 2026** | Civil Services | May 10, 2026 |

---

## 🛠️ Part 12: What We Built / Changed Today

| Task | What we did |
|------|------------|
| ✅ Fixed login | Seeded database — created admin account |
| ✅ Fixed "failed to fetch" | Backend server was not running |
| ✅ Added MPSC exam | Directly inserted into MongoDB |
| ✅ Updated all dates | All 9 exams updated to 2026-2027 |
| ✅ Subscribe button | Replaced bell icon with proper button |
| ✅ Replaced Cloudinary | Full migration to Supabase Storage |
| ✅ Connected Supabase | Live and tested — uploads work! |

---

## 🌟 Part 13: The Complete Flow — Everything Together

```mermaid
flowchart TD
    U([👤 Student]) -->|Opens browser| FE[🌐 React Frontend\nlocalhost:8080]

    FE -->|Login request| BE[⚙️ Express Backend\nlocalhost:5000]
    BE -->|Find user| MG[(🗄️ MongoDB\nUsers, Exams, Docs)]
    BE -->|Send token back| FE

    FE -->|View Exams| BE
    BE -->|Fetch exams| MG
    MG -->|Return exam list| BE
    BE -->|Send exams| FE
    FE -->|Display cards| U

    FE -->|Upload document| BE
    BE -->|Store file| SB[☁️ Supabase Storage\nallexams bucket]
    BE -->|Save metadata + URL| MG
    BE -->|Send success| FE

    U2([🛡️ Admin]) -->|Add/Approve exams| FE
    FE -->|Admin API calls| BE
    BE -->|Write to| MG
```

---

## 📌 Quick Reference — Important Details

| Thing | Value |
|-------|-------|
| **Admin Email** | `admin@docucenter.com` |
| **Admin Password** | `admin123` |
| **Frontend URL** | `http://localhost:8080` |
| **Backend URL** | `http://localhost:5000` |
| **MongoDB Database** | `docucenter` |
| **Supabase Project** | `dwhhaktswodrhapvdjmx.supabase.co` |
| **Supabase Bucket** | `allexams` |
| **Max file upload size** | 10 MB |
| **Allowed file types** | PDF, JPG, PNG, DOCX |
| **JWT token expires** | 24 hours |

---

## 🎯 Part 14: How to Explain This Project to an Interviewer (Master Script)

Use this complete guide when an interviewer asks: *"Tell me about this project,"* *"Why did you build it?"* or *"How does it work technically?"*

---

### 1. The 30-Second Elevator Pitch
> *"I built **AllExams**, a full-stack exam tracking and document management platform tailored for competitive exam aspirants. It solves two major pain points: missing critical registration deadlines across dozens of unorganized government websites, and document panic during registration. The system is built with a **React and TypeScript** frontend, an **Express.js and Node.js** REST API, a **MongoDB** database for flexible exam data, and **Supabase Object Storage** for secure student document storage."*

---

### 2. The "Why I Built This" (Problem Statement & Motivation)
Interviewers love knowing the real-world problem you wanted to solve:

1. **Scattered Information:**  
   In India, exams like UPSC, MPSC, GATE, NEET, and SSC are conducted by completely different boards (NTA, UPSC, State Commissions). Students have to check 15+ different websites every week just to track dates.
2. **Missed Deadlines:**  
   Application windows are short (often only 2–3 weeks). If a student misses the window, an entire year is lost.
3. **Document Disarray:**  
   Every exam demands specific documents (Aadhaar card, 10th/12th marksheets, degree certificates, caste certificates). Students frequently scramble to find or compress these files at cyber cafes.
4. **The Solution:**  
   A centralized hub that gives students real-time countdowns, one-click subscription reminders, and a personal cloud **Document Wallet** where all exam-ready documents are safe and accessible.

---

### 3. "What's in the Project?" (Features & Architecture)

#### For Students:
- **Exam Directory & Countdown:** Filter by category (Civil Services, Engineering, Medical, Banking) with live countdown timers to registration close and exam dates.
- **One-Click Subscriptions:** Toggle subscriptions to exams with instant state feedback.
- **Secure Document Wallet:** Upload and organize certificates and identity documents categorized by type.
- **Direct View/Download:** Instant cloud-streamed access to documents for filling out forms.

#### For Administrators:
- **Dual Exam Ingestion:**
  1. *Manual Entry:* Form with validation for dates, syllabus, fees, and eligibility.
  2. *Automated Search:* Integration with SerpAPI to fetch upcoming exam data automatically.
- **Workflow Approval System:** Review user-submitted or document-extracted exam notifications before publishing them live.
- **System Metrics:** Dashboard overview of active exams, registered users, and system health.

---

### 4. "How It Works Technically" (Step-by-Step Flow)

```mermaid
sequenceDiagram
    autonumber
    actor Student as 👤 Student
    participant UI as 🎨 React Frontend (Vite)
    participant API as ⚙️ Express Backend
    participant Mongo as 🍃 MongoDB (Atlas/Local)
    participant Cloud as ⚡ Supabase Storage

    Note over Student,UI: 1. Authentication
    Student->>UI: Logs in with credentials
    UI->>API: POST /api/auth/login
    API->>Mongo: Find user & verify with bcryptjs
    API-->>UI: Returns signed JWT + Refresh Token
    UI->>UI: Saves token in localStorage & Zustand store

    Note over Student,UI: 2. Document Upload Pipeline
    Student->>UI: Selects "Aadhaar.pdf" & clicks Upload
    UI->>API: POST /api/documents/upload (multipart/form-data)
    API->>API: Multer buffers file in memory (no disk I/O)
    API->>Cloud: Uploads buffer to `allexams/documents/{userId}/`
    Cloud-->>API: Returns permanent public CDN URL
    API->>Mongo: Saves metadata (URL, size, type, storagePath)
    API-->>UI: Returns 201 Created + document object
    UI-->>Student: Document appears instantly in Wallet!
```

---

### 5. Key Architectural Decisions (Why I Chose This Stack)

Be ready to explain **why** you chose these tools over alternatives:

| Choice | Alternative Considered | Why I Chose It |
|---|---|---|
| **MongoDB** | PostgreSQL / MySQL | Exam data has varied, evolving structures (some have multiple exam phases, varied syllabus lists, changing eligibility criteria). Document-based JSON fits naturally without rigid schema migrations. |
| **Supabase Storage** | MongoDB GridFS / Local Disk | Never store large binary blobs in a database or local server disk. Supabase acts as an S3-compatible cloud object store with low latency and dedicated bandwidth. |
| **Zustand** | Redux Toolkit | Zustand provides a clean, hook-based global state with zero boilerplate and a tiny bundle size (<1KB) compared to Redux. |
| **React Query (TanStack)** | useEffect + fetch | Automatically handles caching, background re-fetching, loading/error states, and prevents duplicate API calls. |
| **JWT with bcrypt (12 rounds)** | Plain Session cookies | Stateless authentication enables easy scaling without server-side session stores. Passwords use heavy cryptographic salting (12 rounds). |

---

### 6. Toughest Challenges & How I Solved Them

1. **Storage Decoupling:**  
   *Challenge:* Initially, file uploads were tied to a media-centric CDN. Academic documents like `.docx` and `.pdf` need proper mime-type handling and standard object storage.  
   *Solution:* Migrated the storage pipeline to Supabase Storage using in-memory Multer buffers. If MongoDB fails to save metadata, an automatic rollback hook deletes the uploaded file in Supabase to prevent orphaned storage.

2. **Security & Rate Limiting:**  
   *Challenge:* Preventing brute-force attacks on auth endpoints and unauthorized exam creation.  
   *Solution:* Implemented layered defense: Helmet headers, strict CORS, express-rate-limit (100 req/15 min), and JWT middleware with role checks (`admin` vs `user`).

---

### 7. How to Conclude Your Pitch
> *"To summarize: AllExams combines real-world utility with a production-grade full-stack architecture. It demonstrates secure authentication, decoupled cloud asset management, resilient REST API design, and modern frontend state management. Given more time, I would integrate SMS/WhatsApp notifications via Twilio and an automated web scraper for government exam portals."*

---

> [!TIP]
> **Still confused about something?** The simplest way to think about this whole project:
> - **MongoDB** = the brain 🧠 (remembers everything as text)
> - **Supabase** = the warehouse 🏭 (holds the heavy files)
> - **Express** = the manager 👨‍💼 (takes requests, processes them)
> - **React** = the shop window 🪟 (what users see and click)
