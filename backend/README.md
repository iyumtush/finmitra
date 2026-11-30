# FinMitra Backend — Enterprise Java Spring Boot 3 REST API

<p align="center">
  <img src="https://raw.githubusercontent.com/iyumtush/finmitrai/main/public/logo-transparent.png" alt="FinMitra Logo" width="100" />
</p>

<p align="center">
  <strong>Production-grade, layered REST API backend for the FinMitra Personal Wealth &amp; AI Advisory Platform.</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Java-17-ea580c?style=for-the-badge&logo=openjdk" alt="Java 17">
  <img src="https://img.shields.io/badge/Spring%20Boot-3.3.2-16a34a?style=for-the-badge&logo=springboot" alt="Spring Boot">
  <img src="https://img.shields.io/badge/Spring%20Security-6-15803d?style=for-the-badge&logo=springsecurity" alt="Spring Security">
  <img src="https://img.shields.io/badge/JWT-JJWT%200.12.6-2563eb?style=for-the-badge&logo=jsonwebtokens" alt="JWT">
  <img src="https://img.shields.io/badge/AI-Gemini%203%20Flash%20Preview-7c3aed?style=for-the-badge&logo=googlegemini" alt="Gemini 3 Flash Preview">
  <img src="https://img.shields.io/badge/Database-MySQL%20%7C%20PostgreSQL-0284c7?style=for-the-badge&logo=mysql" alt="Database">
  <img src="https://img.shields.io/badge/Docs-Swagger%20OpenAPI%203-ca8a04?style=for-the-badge&logo=swagger" alt="Swagger">
</p>

<p align="center">
  <strong>Live Web App:</strong> <a href="https://finmitrai.vercel.app"><strong>finmitrai.vercel.app</strong></a> ·
  <strong>Frontend Repo:</strong> <a href="https://github.com/iyumtush/finmitrai"><strong>iyumtush/finmitrai</strong></a>
</p>

---

## Table of Contents

- [Overview](#overview)
- [System Architecture](#system-architecture)
- [Key Features & Capabilities](#key-features--capabilities)
- [REST API Endpoints & Swagger UI](#rest-api-endpoints--swagger-ui)
- [Multi-Database Support](#multi-database-support)
- [Getting Started / Local Setup](#getting-started--local-setup)
- [Docker Containerization (Render Production)](#docker-containerization-render-production)
- [Project Directory Structure](#project-directory-structure)
- [Author & Contact](#author--contact)

---

## Overview

**FinMitra Backend** is the Spring Boot 3.3.2 REST API powering FinMitra. Deployed via Docker on Render ([`https://finmitra-yr6a.onrender.com/health`](https://finmitra-yr6a.onrender.com/health)), it handles user authentication, personal financial ledgers, monthly category budgeting, custom categories, financial persona profiles, and server-side **Google Gemini 3 Flash Preview** financial advisory & receipt Vision OCR.

Key architectural pillars:
- **Layered Architecture:** Clean separation across `controller`, `service`/`impl`, `repository`, `entity`, `dto`, `security`, `config`, and `exception`.
- **Stateless JWT Security:** Custom `JwtAuthenticationFilter` + `JwtTokenProvider` (HMAC-SHA256, 24-hour expiry) with `BCryptPasswordEncoder`.
- **Multi-Database URI Parsing:** `DataSourceConfig.java` auto-detects MySQL vs. PostgreSQL (NeonDB/Supabase) connection URLs and drivers.
- **Zero Client AI Key Leakage:** All Gemini text and multimodal Vision requests stay server-side with comma-separated multi-key failover and deterministic fallback.

---

## System Architecture

```mermaid
flowchart TB
    Client["React 18 SPA / HTTP Client"] -->|JSON + Bearer JWT| FilterChain["Spring Security 6 Filter Chain + JwtAuthenticationFilter"]
    FilterChain --> Controllers["Controllers (Auth, Transaction, Budget, Category, Profile, AI, Health, Test)"]
    Controllers --> Services["Service Layer (Business Logic + AIServiceImpl)"]
    Services -->|Spring Data JPA| Repos["Repositories (User, Transaction, Budget, Category)"]
    Repos --> DB[("MySQL 8 / PostgreSQL")]
    Services -->|Server-Side Gemini API + Multi-Key Failover| Gemini["Gemini 3 Flash Preview"]
```

---

## Key Features & Capabilities

### 1. Stateless Authentication & Authorization
- **`POST /api/auth/signup`**: Validates unique email and stores salted **BCrypt** password hashes.
- **`POST /api/auth/login`**: Verifies credentials and issues a 24-hour **JWT Bearer token**.
- **`GET /api/auth/login` & `/signup`**: Public status/keep-alive endpoints used by the frontend heartbeat to prevent Render free-tier cold starts.

### 2. Financial Transactions, Budgets & Custom Categories
- User-scoped CRUD for income/expense transactions (`OrderByDateDescIdDesc`).
- Category spend limits (`BudgetController`) with live aggregated spend comparisons.
- User-defined categories (`CategoryController`) with custom color tokens.

### 3. Financial Persona & Profile Engine (`ProfileController`)
- Persists demographics, monthly income, fixed costs, EMIs, risk tolerance, retirement age target, and goal corpus on the `User` entity (`UserProfileDto`).

### 4. Context-Aware AI Telemetry & Multimodal Receipt OCR (`AIServiceImpl`)
- **Live Cash-Flow Injection:** Queries the authenticated user's transactions and budgets before constructing personalized prompts for `gemini-3-flash-preview`.
- **Multi-Key Failover (`GEMINI_API_KEY`):** Supports comma-separated API keys (`key1,key2,...`) and rotates seamlessly when a key hits rate limits or errors.
- **Deterministic Offline/Fallback Engine:** Responds to 35% Safe EMI checks (`Net Savings * 0.35`), SIP/gold queries, and top-category spending audits even when no Gemini key is available.
- **Multimodal Vision OCR (`POST /api/ai/parse-receipt`):** Accepts base64 receipt images (`image/jpeg`, `image/png`, etc.) and returns structured `{ merchant, note, amount, category, date, type }` JSON.

---

## REST API Endpoints & Swagger UI

When running locally, explore and test all endpoints interactively at:
- **`http://localhost:8085/swagger-ui/index.html`**

| Category | Method | Endpoint | Access | Description |
| :--- | :---: | :--- | :---: | :--- |
| **System** | `GET` | `/` &amp; `/health` | Public | Root service info &amp; health check (`{"status":"UP"}`) |
| **Auth** | `POST` | `/api/auth/signup` | Public | Register a new user account |
| **Auth** | `POST` | `/api/auth/login` | Public | Authenticate user &amp; return JWT Bearer token |
| **Auth** | `GET` | `/api/auth/login` &amp; `/signup` | Public | Lightweight endpoint status &amp; keep-alive target |
| **Profile** | `GET` | `/api/profile` | Protected | Fetch user financial persona |
| **Profile** | `PUT` | `/api/profile` | Protected | Update financial persona &amp; goals |
| **Transactions** | `GET` | `/api/transactions` | Protected | List all transactions for current user |
| **Transactions** | `POST` | `/api/transactions` | Protected | Create an income or expense transaction |
| **Transactions** | `PUT` | `/api/transactions/{id}` | Protected | Update an existing transaction by ID |
| **Transactions** | `DELETE` | `/api/transactions/{id}` | Protected | Delete a transaction by ID |
| **Budgets** | `GET` | `/api/budgets` | Protected | List category budgets &amp; computed spend |
| **Budgets** | `POST` | `/api/budgets` | Protected | Create or update a category budget cap |
| **Categories** | `GET` | `/api/categories` | Protected | List custom categories |
| **Categories** | `POST` | `/api/categories` | Protected | Create a custom category |
| **Categories** | `DELETE` | `/api/categories/{id}` | Protected | Delete a custom category by ID |
| **AI Advisor** | `GET` | `/api/ai/insights` | Public / Optional JWT | Generate AI + rule-based financial health insights |
| **AI Advisor** | `POST` | `/api/ai/chat` | Public / Optional JWT | Conversational Gemini AI financial chat |
| **AI Vision** | `POST` | `/api/ai/parse-receipt` | Public / Optional JWT | Parse receipt images via Gemini Vision OCR |
| **Diagnostics** | `GET` | `/api/test/me` | Protected | Verify JWT authentication context |

---

## Multi-Database Support

[`DataSourceConfig.java`](src/main/java/com/finmitra/config/DataSourceConfig.java) inspects `SPRING_DATASOURCE_URL` / `DATABASE_URL` at startup:
- **MySQL 8+:** Default local configuration (`jdbc:mysql://localhost:3306/finmitra_db`).
- **PostgreSQL / NeonDB / Supabase:** Automatically parses `postgres://`, `postgresql://`, and `jdbc:postgresql://` URIs (including embedded credentials), selects `org.postgresql.Driver`, appends `?sslmode=require` when absent, and strips incompatible parameters such as `channel_binding`.

---

## Getting Started / Local Setup

### Prerequisites
- **Java:** JDK 17+
- **Maven:** Use included `./mvnw` wrapper
- **Database:** Local MySQL 8 (`CREATE DATABASE finmitra_db;`) or cloud PostgreSQL URI

### 1. Configure Environment Variables
```bash
cp .env.example .env
```
Update `.env` (or pass directly in environment):
```properties
PORT=8085
DATABASE_URL=jdbc:mysql://localhost:3306/finmitra_db
SPRING_DATASOURCE_USERNAME=root
SPRING_DATASOURCE_PASSWORD=your_mysql_password
JWT_SECRET=your-256-bit-secret
GEMINI_API_KEY=key1,key2
```

### 2. Run Locally
```bash
./mvnw clean spring-boot:run
```
- **API Base:** `http://localhost:8085`
- **Swagger UI:** `http://localhost:8085/swagger-ui/index.html`

---

## Docker Containerization (Render Production)

The multi-stage [`Dockerfile`](Dockerfile) builds the Spring Boot JAR with Maven 3.9.6 + Temurin 17 and runs on `eclipse-temurin:17-jre` with memory limits tuned for Render (`-Xmx384m -Xms128m -XX:+UseSerialGC`) and dynamic `${PORT:-8085}` binding:

```bash
docker build -t finmitra-backend .
docker run -p 8085:8085 \
  -e PORT=8085 \
  -e DATABASE_URL="jdbc:mysql://host.docker.internal:3306/finmitra_db" \
  -e SPRING_DATASOURCE_USERNAME="root" \
  -e SPRING_DATASOURCE_PASSWORD="password" \
  -e JWT_SECRET="your-secret" \
  -e GEMINI_API_KEY="your-gemini-key" \
  finmitra-backend
```

---

## Project Directory Structure

```text
backend/
├── pom.xml                               # Maven project dependencies & plugins
├── Dockerfile                            # Multi-stage production container build
├── mvnw & mvnw.cmd                       # Maven wrapper scripts
├── .env.example                          # Backend environment template
├── .gitignore                            # Java/Maven ignore rules
└── src/main/
    ├── resources/
    │   └── application.yml               # Port, DataSource, JPA, JWT & Gemini config
    └── java/com/finmitra/
        ├── FinMitraApplication.java      # Spring Boot entry point
        ├── config/
        │   ├── DataInitializer.java      # Seed data initializer
        │   ├── DataSourceConfig.java     # Dynamic MySQL/PostgreSQL DataSource bean
        │   └── SecurityConfig.java       # SecurityFilterChain, CORS & Swagger config
        ├── controller/                   # Auth, Transaction, Budget, Category, Profile, AI, Health, Test
        ├── dto/                          # Auth, Transaction, Budget, Category, AI, Profile DTOs
        ├── entity/                       # User, Transaction, Budget, Category
        ├── exception/                    # GlobalExceptionHandler, APIException, ErrorDetails
        ├── repository/                   # JPA repositories
        ├── security/                     # JwtTokenProvider, JwtAuthenticationFilter, EntryPoint, CustomUserDetailsService
        └── service/ & impl/              # AuthService, TransactionService, BudgetService, CategoryService, ProfileService, AIService
```

---

## Author & Contact

- **Developer:** Tushar Ingale ([@iyumtush](https://github.com/iyumtush))
- **Live Frontend App:** [`https://finmitrai.vercel.app`](https://finmitrai.vercel.app)
- **Standalone Frontend Repo:** [`github.com/iyumtush/finmitrai`](https://github.com/iyumtush/finmitrai)
- **Full-Stack Monorepo:** [`github.com/iyumtush/finmitra`](https://github.com/iyumtush/finmitra)
