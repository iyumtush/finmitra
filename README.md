# FinMitra — Full-Stack AI Financial Adviser & Wealth Platform

<p align="center">
  <img src="https://raw.githubusercontent.com/iyumtush/finmitrai/main/public/logo-transparent.png" alt="FinMitra Logo" width="100" />
</p>

<p align="center">
  <strong>Full-stack monorepo combining a React 18 / Vite 5 wealth-intelligence SPA with an enterprise Java 17 / Spring Boot 3.3.2 REST API backend.</strong>
</p>

<p align="center">
  <a href="https://finmitrai.vercel.app"><img src="https://img.shields.io/badge/Live%20App-finmitrai.vercel.app-00677e?style=for-the-badge&logo=vercel" alt="Live App"></a>
  <img src="https://img.shields.io/badge/Frontend-React%2018%20%7C%20Vite%205-2563eb?style=for-the-badge&logo=react" alt="React 18">
  <img src="https://img.shields.io/badge/Backend-Spring%20Boot%203.3.2-16a34a?style=for-the-badge&logo=springboot" alt="Spring Boot 3">
  <img src="https://img.shields.io/badge/Java-17-ea580c?style=for-the-badge&logo=openjdk" alt="Java 17">
  <img src="https://img.shields.io/badge/Database-MySQL%20%7C%20PostgreSQL-0284c7?style=for-the-badge&logo=mysql" alt="MySQL / PostgreSQL">
  <img src="https://img.shields.io/badge/AI-Gemini%203%20Flash%20Preview-7c3aed?style=for-the-badge&logo=googlegemini" alt="Gemini 3 Flash Preview">
  <img src="https://img.shields.io/badge/Security-Stateless%20JWT%20(JJWT)-dc2626?style=for-the-badge&logo=jsonwebtokens" alt="JWT">
</p>

---

## Live Deployments & Synced Repositories

- **Live Frontend (Vercel):** [`https://finmitrai.vercel.app`](https://finmitrai.vercel.app) *(Vercel rewrites `/api/:path*` to Render)*
- **Live Backend Health Check (Render Docker):** [`https://finmitra-yr6a.onrender.com/health`](https://finmitra-yr6a.onrender.com/health)
- **Custom Domain (Configured, Pending Delegation):** `finmitraai.qzz.io` *(Cloudflare DNS `A`/`CNAME`/`_vercel` `TXT` + Vercel domain records configured; awaiting DigitalPlat `ns1`/`ns2` delegation)*
- **Frontend Repositories:** [`iyumtush/finmitrai`](https://github.com/iyumtush/finmitrai) &amp; [`iyumtush/finmitra_ai`](https://github.com/iyumtush/finmitra_ai)

---

## Recent Platform Updates

### Frontend (`frontend/`)
- **100% Spring Boot REST API Integration:** All authentication, profile, ledger, budget, category, and AI requests execute against `/api/*` (proxied locally via `vite.config.js` to `:8085`, and in production via `vercel.json` to Render).
- **Centered Liquid-Glass Authentication & Google Maintenance Flow (`AuthPage`, `AuthBackdrop`, `GoogleMaintenancePage`):** Fullscreen frosted-glass sign-in/sign-up matching dashboard navy/cyan tokens, full Dark/Light theme support with autofill override styling (`-webkit-box-shadow`), and View Transition routing (`#maintenance`) for Google SSO under maintenance.
- **4-Step Onboarding & Multi-Category Budget Builder (`OnboardingModal`, `RupeeCoinLoader`):** Captures income, fixed costs, EMIs, demographics, investment horizon/risk, and multi-category monthly budgets right after first login.
- **Expandable ChatGPT-Style AI Adviser (`ChatBotWidget`):** Persistent multi-session chat history sidebar, automatic context-aware conversation subject naming, voice dictation (`SpeechRecognition`), in-chat receipt upload/OCR auto-logging, quick-action prompt chips, clipboard copy, and `.txt`/`.json` transcript export.
- **Optimistic Cache & Cold-Start Keep-Alive:** Instant optimistic `localStorage` updates (`transactionApi.js`, `budgetApi.js`) eliminate null metrics while syncing with Java, and `App.jsx` pings `/api/auth/login` on load + every 10 minutes to wake/keep Render warm.
- **Clean 5-View Shell:** `Dashboard`, `Transactions`, `Budget`, `AI Insights`, `Profile & Goals` with responsive desktop `Sidebar` & mobile `BottomNav` (thesis/architecture links removed from public UI).

### Backend (`backend/`)
- **Gemini 3 Flash Preview & Multi-Key Rotation:** Configured default endpoint `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent` with comma-separated `GEMINI_API_KEY` failover across chat, insights, and Vision receipt parsing (`AIServiceImpl.java`).
- **Conversational Advisory & Deterministic Fallbacks:** Natural human-style financial system prompts paired with deterministic rules (35% Safe EMI check, category audits, investment suggestions) when offline or without API keys.
- **Dynamic Containerized Deployment (`Dockerfile`):** Multi-stage Maven + Temurin 17 JRE image binding dynamic `${PORT:-8085}` with tuned heap flags (`-Xmx384m -Xms128m -XX:+UseSerialGC`) for low-memory PaaS hosts like Render.
- **Dual-Database Auto-Configuration (`DataSourceConfig.java`):** Automatically parses `mysql://`, `postgres://`, `postgresql://`, or `jdbc:` URLs (with URL-decoded credentials and SSL defaults for NeonDB/Supabase PostgreSQL).

---

## Repository Structure

```text
finmitra/
├── package.json                        # Root helper scripts (dev:frontend, dev:backend, build:*)
├── .gitignore                          # Protects .env files, target/, node_modules/, dist/
├── README.md                           # Monorepo documentation
├── THESIS_CONTEXT.md                   # System context notes
│
├── frontend/                           # React 18 + Vite 5 + Tailwind CSS SPA
│   ├── index.html                      # Entry HTML, favicons & Google Fonts
│   ├── package.json                    # Frontend dependencies & Vite scripts
│   ├── vite.config.js                  # Dev server on :3000 with /api proxy to :8085
│   ├── vercel.json                     # Vercel Edge rewrites (/api/* -> Render backend)
│   ├── public/                         # Brand logos, favicons & PWA site.webmanifest
│   └── src/
│       ├── App.jsx                     # Theme/Auth providers & Render 10-min keep-alive
│       ├── api/                        # Spring Boot connectors (auth, profile, tx, budget, category, ai)
│       ├── components/
│       │   ├── auth/                   # Centered glass AuthPage, AuthBackdrop, GoogleMaintenancePage
│       │   ├── chat/                   # Expandable multi-session ChatBotWidget + voice/OCR
│       │   ├── common/                 # ExportDropdown & transparent RupeeCoinLoader
│       │   ├── dashboard/              # KPI cards, Recharts graphs, category & tx widgets
│       │   ├── layout/                 # Sidebar (5 tabs), TopHeader, BottomNav
│       │   └── onboarding/             # 4-step OnboardingModal with multi-category budget builder
│       ├── context/                    # AuthContext (JWT) & ThemeContext (dark/light)
│       ├── pages/DashboardPage.jsx     # Authenticated dashboard shell
│       ├── utils/exportUtils.js        # UTF-8 BOM CSV, printable PDF, TXT & JSON exports
│       └── views/                      # DashboardView, TransactionsView, BudgetView, AIInsightView, ProfileView
│
└── backend/                            # Java 17 + Spring Boot 3.3.2 REST API
    ├── Dockerfile                      # Multi-stage Maven build + Temurin 17 JRE runtime
    ├── pom.xml                         # Spring Boot 3.3.2, JJWT 0.12.6, SpringDoc OpenAPI 2.6.0
    ├── mvnw & mvnw.cmd                 # Maven wrapper binaries
    ├── .env.example                    # Backend environment template
    ├── README.md                       # Detailed backend & Docker docs
    └── src/main/
        ├── resources/application.yml   # Server port, JPA, JWT & Gemini config
        └── java/com/finmitra/
            ├── config/                 # SecurityConfig, DataSourceConfig, DataInitializer
            ├── controller/             # Auth, Transaction, Budget, Category, Profile, AI, Health, Test
            ├── dto/                    # Request/Response payloads & UserProfileDto
            ├── entity/                 # User, Transaction, Budget, Category JPA entities
            ├── exception/              # GlobalExceptionHandler, APIException, ErrorDetails
            ├── repository/             # Spring Data JPA repositories
            ├── security/               # JwtTokenProvider, JwtAuthenticationFilter, EntryPoint, UserDetailsService
            └── service/ & impl/        # Business logic & Gemini Telemetry + Vision OCR service
```

---

## Quick Start (Running Both Workspaces Locally)

### Prerequisites
- **Java 17+** (`java -version`)
- **Node.js 18+** & **npm** (`node -v`, `npm -v`)
- **MySQL 8+** (`CREATE DATABASE finmitra_db;`) or **PostgreSQL / NeonDB**

### Step 1: Configure & Start the Spring Boot Backend
From the monorepo root (or inside `backend/`):

```bash
cd backend
cp .env.example .env
# Edit backend/.env with DATABASE_URL / SPRING_DATASOURCE_USERNAME / SPRING_DATASOURCE_PASSWORD / JWT_SECRET / GEMINI_API_KEY

# Run via Maven wrapper (supports comma-separated keys for automatic failover)
GEMINI_API_KEY="key1,key2" ./mvnw spring-boot:run
```

Or from the monorepo root: `npm run dev:backend`

- **Backend Base URL:** `http://localhost:8085`
- **Health Check:** `http://localhost:8085/health`
- **Interactive Swagger UI:** `http://localhost:8085/swagger-ui/index.html`

### Step 2: Start the React Frontend
Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Or from the monorepo root (once `frontend` dependencies are installed): `npm run dev:frontend`

- **Frontend URL:** `http://localhost:3000`
- Any `/api/*` request from Vite on port `3000` proxies to `VITE_BACKEND_URL` (default `http://localhost:8085`).

---

## Security & Architecture Highlights

1. **Server-Side AI Key Protection:** Browser clients only call `/api/ai/*` on Spring Boot; `GEMINI_API_KEY` never leaves the server.
2. **Multi-Key Failover & Zero-Downtime Fallback:** `AIServiceImpl.java` splits comma-separated keys (`GEMINI_API_KEY="k1,k2,..."`) and automatically fails over on errors before falling back to deterministic financial calculations. Both server and client compute fallback rules cleanly.
3. **Stateless Spring Security 6 + JJWT 0.12.6:**
   - Passwords hashed with `BCryptPasswordEncoder`.
   - 24-hour HMAC-SHA256 JWT tokens validated via `JwtAuthenticationFilter`.
   - Public routes: `/`, `/health`, `/api/auth/**`, `/api/ai/**`, `/v3/api-docs/**`, `/swagger-ui/**`, `/swagger-ui.html` (AI endpoints personalize using DB telemetry when an authenticated JWT `Principal` is present).
   - Protected routes: `/api/transactions/**`, `/api/budgets/**`, `/api/categories/**`, `/api/profile/**`, `/api/test/**`.
4. **Multi-Database Engine (`DataSourceConfig.java`):** Parses standard JDBC strings as well as `mysql://`, `postgres://`, and `postgresql://` URIs, auto-selecting MySQL Connector/J or PostgreSQL JDBC driver with `sslmode=require` defaults for cloud PostgreSQL.

---

## REST API Reference

| Method | Endpoint | Description | Access |
| :--- | :--- | :--- | :--- |
| `GET` | `/` &amp; `/health` | Service status &amp; Render health check (`{"status":"UP"}`) | Public |
| `POST` | `/api/auth/signup` | Register a new user account (BCrypt password hashing) | Public |
| `POST` | `/api/auth/login` | Authenticate credentials and issue JWT Bearer token | Public |
| `GET` | `/api/auth/login` &amp; `/signup` | Lightweight GET keep-alive / endpoint status info | Public |
| `GET` | `/api/ai/insights` | Generate personalized financial health summary &amp; savings advice | Public / Optional JWT |
| `POST` | `/api/ai/chat` | Conversational Gemini financial advisor with DB telemetry injection | Public / Optional JWT |
| `POST` | `/api/ai/parse-receipt` | Multimodal Gemini Vision receipt OCR extraction | Public / Optional JWT |
| `GET` | `/api/profile` | Retrieve financial persona, cash flow, risk tolerance &amp; targets | `Bearer <JWT>` |
| `PUT` | `/api/profile` | Update financial profile &amp; retirement/goal parameters | `Bearer <JWT>` |
| `GET` | `/api/transactions` | List user transactions sorted by date/ID descending | `Bearer <JWT>` |
| `POST` | `/api/transactions` | Create a new income or expense transaction | `Bearer <JWT>` |
| `PUT` | `/api/transactions/{id}` | Update an existing user transaction | `Bearer <JWT>` |
| `DELETE` | `/api/transactions/{id}` | Delete an existing user transaction | `Bearer <JWT>` |
| `GET` | `/api/budgets` | List monthly category budget limits &amp; current spent amounts | `Bearer <JWT>` |
| `POST` | `/api/budgets` | Create or update a monthly category budget limit | `Bearer <JWT>` |
| `GET` | `/api/categories` | List custom user spending categories | `Bearer <JWT>` |
| `POST` | `/api/categories` | Create a custom user category | `Bearer <JWT>` |
| `DELETE` | `/api/categories/{id}` | Delete a custom category | `Bearer <JWT>` |
| `GET` | `/api/test/me` | Return authenticated user verification payload | `Bearer <JWT>` |

---

## Author & Links

- **Developer:** Tushar Ingale ([@iyumtush](https://github.com/iyumtush))
- **Live Web App:** [`https://finmitrai.vercel.app`](https://finmitrai.vercel.app)
- **Live Backend Health:** [`https://finmitra-yr6a.onrender.com/health`](https://finmitra-yr6a.onrender.com/health)
- **Standalone Frontend Repo:** [`iyumtush/finmitrai`](https://github.com/iyumtush/finmitrai)
