# Digital Showcase

> **One Platform. Every Achievement. Your Digital Identity.**

Digital Showcase is a modern, responsive frontend prototype for a centralized student portfolio and technical talent discovery SaaS platform built with **React**, **Vite**, **Tailwind CSS**, **React Router DOM**, **Lucide React**, and **Recharts**.

---

## Key Capabilities

### 1. Public Access & Portfolio Sharing
- **Landing Page (`/`)**: Hero value proposition, live showcase preview card, platform demonstration statistics, 6 core feature pillars, 5-step workflow, featured student profiles, and dual portal CTAs.
- **Public Talent Directory (`/explore`)**: Publicly searchable and filterable student showcase directory (by keyword, branch, graduation year, CGPA, and sorting).
- **Public Student Portfolio (`/student/:slug`)**: Shareable digital portfolio (e.g. `/student/bipin-pusuluri`) respecting each student's granular privacy visibility controls.
- **Informational Pages**: `/about`, `/contact`, `/privacy`, and `/terms`.

### 2. Separate Student & Recruiter Authentication (Demo Mode)
- **Student Portal (`/login/student`, `/register/student`)**: Academic/creator-focused cobalt & violet UI supporting demo sign-in, email/password validation, Remember Me, and 7-field student registration.
- **Recruiter Talent Suite (`/login/recruiter`, `/register/recruiter`)**: Distinct executive slate/violet corporate UI supporting work-email login, one-click demo access, and recruiter registration.
- **Prototype Security Notice**: Authentication is frontend-only using mock accounts and browser `localStorage` for demonstration purposes.

### 3. Student Dashboard (`/student-dashboard/*`)
- **Overview**: Dynamic profile completion progress bar with interactive checklist, KPI cards, Recharts coding performance chart, recent activity feed, recent projects, latest certifications, and public profile preview.
- **Full CRUD Profile Management** (persisted to `localStorage`):
  - **My Profile**: Personal info, avatar upload/generator, bio, LinkedIn & portfolio URLs.
  - **Academic Details**: College, degree, branch, CGPA, graduation year, semester, and academic honors.
  - **Technical Skills**: Categorized skills (Programming Languages, Frontend, Backend, Databases, Tools, Other Technologies) with add/edit/delete.
  - **Projects**: Add, edit, and delete projects with status, tech stack tags, repository/live links, and local image upload or auto-generated SVG covers.
  - **Certifications**: Upload local certificate images or PDFs (with inline preview modal), credential IDs, and verification URLs.
  - **Coding Profiles**: Manual entry & editing for **LeetCode**, **HackerRank**, **CodeChef**, **Codeforces**, and **GeeksforGeeks**, transparently labeled `Self-Reported • Manual Entry` (never misrepresented as verified API data).
  - **GitHub Activity**: Manual GitHub stats, contributions heatmap placeholder, Recharts language distribution chart, and popular repository CRUD.
  - **Achievements**: Internships, hackathon wins/participation, competitions, workshops, and research publications.
  - **Resume**: Local PDF upload/download plus an auto-generated ATS-ready printable resume (`Print / Save as PDF`).
  - **Settings**: Public URL slug customization, per-section public visibility toggles, Light/Dark mode, JSON export, and demo data reset.

### 4. Recruiter Dashboard (`/recruiter-dashboard/*`)
- **Overview**: Pool KPIs, top technical profiles, recently registered students, recent projects, recent certifications, and branch distribution chart.
- **Discover Students**: Curated talent segments with instant Save & Shortlist actions.
- **Search Candidates**: Multi-attribute filter workbench (keyword, college, branch, graduation year, min CGPA, programming language, technical skills, min LeetCode solved, min GitHub repos, min certifications, and sorting).
- **Saved Profiles & Shortlisted Candidates**: Bookmark candidates, manage pipeline stages (`Shortlisted`, `Screening`, `Interviewing`, `Final Review`, `Offer Ready`), record private recruiter evaluation notes, and export shortlisted candidates to CSV.
- **Integrated Candidate Evaluation View (`/recruiter-dashboard/candidate/:slug`)**: Full candidate portfolio with top recruiter action bar.

---

## Tech Stack

- **React 19** & **Vite**
- **Tailwind CSS v4** (`@tailwindcss/vite`, class-based Light & Dark mode)
- **React Router DOM v7**
- **Lucide React** icons
- **Recharts** data visualizations

---

## Project Structure

```text
src/
  assets/               # Brand SVG assets
  components/
    common/             # Button, Card, Badge, Modal, ConfirmDialog, EmptyState, StudentCard, StudentPortfolioView
    layout/             # Navbar, Footer, DashboardLayout
    student/            # StudentShell & 11-item navigation config
    recruiter/          # RecruiterShell & pipeline navigation
  context/              # AuthContext, DataContext, ThemeContext, ToastContext
  data/                 # mockStudents (8), mockProjects (14), mockCertifications (16), mockRecruiters (3)
  hooks/                # useLocalStorage, useDocumentTitle
  pages/
    public/             # LandingPage, ExploreStudentsPage, PublicStudentProfilePage, InfoPages, NotFoundPage
    auth/               # AuthRoleSelectPage, StudentAuthPages, RecruiterAuthPages
    student/            # Overview, Profile, Academics, Skills, Projects, Certifications, Coding, GitHub, Achievements, Resume, Settings
    recruiter/          # Overview, Discover, Search, Saved, Shortlisted, Candidate Evaluation, Settings
  services/
    storageService.js   # Versioned localStorage persistence & reset helpers
    apiAdapters.js      # Future backend & platform API integration contracts
  utils/                # formatters, validators, profileCompletion
  routes/               # AppRoutes, ProtectedRoute
  App.jsx
  main.jsx
```

---

## Demo Accounts

All preset accounts use password: `password123` (or click one-click demo buttons on either login page).

### Student Demo Accounts
- **Bipin Pusuluri** (`bipin.pusuluri@student.edu`) — Public URL: `/student/bipin-pusuluri`
- **Ananya Sharma** (`ananya.sharma@student.edu`) — Public URL: `/student/ananya-sharma`
- *(Plus 6 additional realistic student profiles across NIT, IIIT, BITS, VIT, COEP, SRM, DTU, and PSG)*

### Recruiter Demo Accounts
- **Vikramaditya Rao** (`vikram.rao@finstack-demo.com`) — FinStack Technologies
- **Priya Menon** (`priya.menon@cloudscale-demo.com`) — CloudScale Systems
- **Siddharth Verma** (`siddharth@verveai-demo.com`) — Verve AI Labs

---

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Run ESLint checks
npm run lint
```

---

## Future Backend Integration

This frontend prototype isolates persistence inside `src/services/storageService.js` and external sync contracts inside `src/services/apiAdapters.js`. To connect a REST/GraphQL backend later:
1. Replace `storageService` calls inside `DataContext.jsx` and `AuthContext.jsx` with authenticated `fetch` / Axios API calls.
2. Implement server-side OAuth or public API fetchers behind `/api/integrations/{leetcode,codeforces,codechef,hackerrank,gfg,github}/:username` and update the `source` tag from `'self-reported'` to `'verified-api'`.
