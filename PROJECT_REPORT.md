# Amdox | Executive Talent Protocol - Project Report

**Date:** 2026-02-13
**Version:** 0.0.0 (Prototype/Alpha)

---

## 1. Executive Summary

**Amdox** is a premium, high-frequency talent acquisition platform designed to bridge the gap between elite executive talent and forward-thinking organizations. The platform operates on a "Dual-Protocol" interface, providing distinct, optimized experiences for both Job Seekers and Employers.

The current iteration allows for role-based access (Job Seeker vs. Employer), dashboard data visualization, and a simulated high-fidelity user experience using modern web technologies.

---

## 2. Technology Stack

The project is built on a modern, high-performance frontend stack designed for speed and visual fidelity.

### Core Frameworks & Libraries
*   **Frontend Engine:** [React 19](https://react.dev/)
*   **Build Tool:** [Vite](https://vitejs.dev/) (v7.2.4)
*   **Routing:** [React Router v7](https://reactrouter.com/)
*   **Language:** JavaScript (ESNext)

### UI & Styling
*   **Styling Engine:** [Tailwind CSS v4](https://tailwindcss.com/)
*   **Utility Libraries:** `clsx`, `tailwind-merge` for dynamic class management.
*   **Icons:** [Lucide React](https://lucide.dev/)
*   **Animations:** [Framer Motion](https://www.framer.com/motion/) for fluid, layout-driven transitions.

### Data & State Management
*   **State:** React Context API (`AuthContext`, `JobContext`)
*   **Persistence:** `localStorage` (Current implementation for simulating persistent sessions).

---

## 3. System Architecture

### 3.1 Authentication & Security (Current State)
The application currently utilizes a **Simulated Authentication Protocol**.
*   **Mechanism:** `AuthContext.jsx` manages user sessions.
*   **Storage:** User credentials and session data are stored in the browser's `localStorage` to persist state across refreshes.
*   **Mocking:** Login and Registration simulate network latency (`setTimeout`) to mimic real-world API interactions.
*   **Roles:**
    *   **Seeker:** Access to job search, application tracking, and profile management.
    *   **Employer:** Access to talent pools, candidate pipelines, and job posting analytics.

### 3.2 Feature Modules

#### **A. The Seeker Protocol (Candidate Hub)**
Designed for the executive job seeker.
*   **Repository Scan:** A search interface filtering roles by salary, type, and domain.
*   **Application Tracking:** KanBan or list-style view of application statuses.
*   **Profile Optimization:** Tools for seekers to present their "Executive Brand."

#### **B. The Employer Protocol (Acquisition Terminal)**
Designed for hiring managers and recruiters.
*   **Talent Intelligence:** Dashboards displaying metrics on active roles and candidate inflow.
*   **Live Audit:** Real-time monitoring of the hiring pipeline.
*   **Candidate Management:** A high-density interface for reviewing applications (`CandidateCard.jsx`).

#### **C. Messaging System**
*   **Real-time Communication:** Interface for direct messaging between talent and employers (`Messages.jsx`).

---

## 4. Project Structure

The project follows a scalable feature-based directory structure.

```text
src/
├── assets/             # Static assets (images, fonts)
├── components/         # Reusable UI components
│   ├── candidates/     # Candidate-specific components (Cards, Lists)
│   ├── Home/           # Landing page sections
│   ├── ui/             # Generic UI elements (Buttons, Inputs - likely Shadcn/Custom)
│   └── ...
├── context/            # Global State Providers
│   ├── AuthContext.jsx # User session management
│   └── ...
├── data/               # Mock data files for prototyping
├── hooks/              # Custom React Hooks
├── pages/              # Application Route Views
│   ├── EmployerDashboard.jsx
│   ├── JobSeekerDashboard.jsx
│   ├── Messages.jsx
│   ├── RegisterJobSeeker.jsx
│   └── ...
├── utils/              # Helper functions (CN, formatters)
├── App.jsx             # Main Application Entry & Routing
└── main.jsx            # DOM Injection Point
```

---

## 5. Deployment & Setup

### Prerequisites
*   Node.js (v18 or higher)
*   npm (v9 or higher)

### Local Development
1.  **Clone Source:**
    ```bash
    git clone <repository-url>
    ```
2.  **Install Dependencies:**
    ```bash
    npm install
    ```
3.  **Ignite Dev Server:**
    ```bash
    npm run dev
    ```
4.  **Access:**
    Open `http://localhost:5173` in a modern browser.

---

## 6. Recommendations & Roadmap

To transition this project from **Prototype** to **Production**, the following steps are recommended:

1.  **Backend Integration:** Replace `AuthContext` mock logic with a real Identity Provider (e.g., Firebase Auth, Auth0, or Supabase).
2.  **Database Connection:** Connect to a persistent database (PostgreSQL/MongoDB) to store jobs, profiles, and messages instead of static/local data.
3.  **API Layer:** Implement a REST or GraphQL API to handle data fetching safely.
4.  **Type Safety:** Consider migrating to TypeScript to enforce strict typing for complex data structures (Candidate profiles, Job specs).
