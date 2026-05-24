# Technical Specification: Brain Warm-up Application

## 1. Introduction

This document outlines the technical specifications for a web-based brain warm-up application designed to enhance cognitive and physical readiness before daily work. The application will cater to two primary user groups: "Cognitive Workers" and "Physical Workers", offering tailored warm-up routines, performance evaluation, AI-driven adaptation, and gamification.

### 1.1. Project Goal
To provide users with personalized, short, interactive warm-up routines that optimize their mental and physical state, ultimately leading to improved focus, reaction, memory, and stability for their respective work tasks.

### 1.2. Target Audience
*   **Cognitive Workers:** Programmers, designers, video editors, marketers, writers, students, AI engineers, traders.
*   **Physical Workers:** Drivers, technicians, factory workers, machine operators, builders, logistics personnel, shippers.

### 1.3. Core Functionality
*   Personalized 3-7 minute warm-up routines.
*   "Brain Readiness Score" (Focus, Reaction, Memory, Stability).
*   Progress tracking and visualization.
*   AI-driven routine generation and difficulty adaptation.
*   Gamification elements (XP, ranks, streaks).
*   Two distinct modes: Cognitive Worker Mode and Physical Worker Mode, each with specific mini-games/exercises.

### 1.4. Technology Stack
*   **Frontend:** Next.js (React Framework)
*   **Backend:** Node.js (Express.js)
*   **Database:** SQLite

## 2. Architecture Overview

The application will follow a client-server architecture. The Next.js frontend will communicate with a Node.js backend via RESTful APIs. SQLite will serve as the database for storing user profiles, game results, session data, and progress metrics. AI components for personalization and adaptation will be integrated within the Node.js backend.

```
+-----------------------+
|       Frontend        |
|       (Next.js)       |
|                       |
| - UI/UX for Games     |
| - Data Visualization  |
| - User Interaction    |
+-----------|-----------+
            | (RESTful API Calls)
+-----------|-----------+
|        Backend        |
|       (Node.js)       |
|                       |
| - API Endpoints       |
| - Game Logic Engine   |
| - AI Integration      |
|   (Routine Gen, Diff Adap, State Analyzer) |
| - Data Processing     |
| - Authentication      |
+-----------|-----------+
            | (SQLite)
+-----------|-----------+
|       Database        |
|       (SQLite)        |
|                       |
| - User Profiles       |
| - Warm-up Sessions    |
| - Game Results        |
| - Progress Metrics    |
| - Gamification Data   |
+-----------------------+
```

## 3. Frontend (Next.js)

### 3.1. Framework & Libraries
*   **Next.js:** For building the React application, leveraging its features for potentially server-side rendering (SSR) or static site generation (SSG) for performance and SEO (if applicable).
*   **React:** Core UI library.
*   **State Management:** React Context API, or a lightweight library like Zustand/Jotai for application-wide state.
*   **Data Visualization:** Chart.js or similar library for rendering interactive graphs and charts.
*   **Styling:** Tailwind CSS or Styled Components for a modular and consistent design system.

### 3.2. User Interface (UI)
*   **Dashboard:** Displays the daily warm-up routine, current "Brain Readiness Score" (Focus, Reaction, Memory, Stability), and quick links to modes.
*   **Mode Selection Screen:** Clear, intuitive interface to select between "Cognitive Worker Mode" and "Physical Worker Mode".
*   **Mini-Game Interfaces:** Dedicated, highly interactive, and responsive UIs for each warm-up game. These UIs must provide real-time feedback and clear instructions.
    *   Examples: Reaction Grid (tap targets), Context Switching (input text/numbers), Working Memory (sequence recall), Focus Tracking (eye movement following), Typing Sprint (typing area), Logic Spark (interactive puzzles), Peripheral Vision Test (quick tap), Hazard Detection (image interaction), Hand Coordination (drag/rotate elements), Decision Reflex (button selection), Audio Awareness (reaction to sound).
*   **Guided Exercises:** Animated guides and audio cues for "Deep Focus Breathing" and "Breathing + Body Activation" exercises.
*   **Progress Tracking:** Dynamic charts and graphs showing historical performance for various metrics (reaction time, focus consistency, fatigue, sleep correlation).
*   **Gamification Display:** Visual representation of XP, current rank, streaks, and achieved milestones/badges.
*   **User Profile & Settings:** Interface for managing user data, sound preferences, notification settings, and optional sleep/fatigue input.

### 3.3. Interactivity & Responsiveness
*   All game components must be highly interactive and responsive to user input (mouse, touch).
*   The UI should adapt seamlessly to different screen sizes (desktop, tablet, mobile).

## 4. Backend (Node.js)

### 4.1. Framework & Libraries
*   **Express.js:** For building a robust and efficient RESTful API.
*   **Database ORM/Driver:** `sqlite3` package directly or a lightweight ORM like Knex.js if schema migrations and more complex queries are anticipated.
*   **Authentication:** `jsonwebtoken` for JWT-based authentication, `bcrypt` for password hashing.
*   **Validation:** `joi` or `express-validator` for input validation.

### 4.2. API Endpoints
*   **Authentication:**
    *   `POST /api/auth/register`: User registration.
    *   `POST /api/auth/login`: User login, returns JWT.
*   **User Management:**
    *   `GET /api/user/profile`: Retrieve user profile.
    *   `PUT /api/user/profile`: Update user profile.
*   **Warm-up Sessions:**
    *   `GET /api/modes`: Retrieve available modes and their associated warm-ups.
    *   `POST /api/warmups/start`: Initialize a new warm-up session, optionally requesting an AI-generated routine.
    *   `POST /api/warmups/complete`: Submit results for a completed warm-up session, including game scores and session metrics.
    *   `GET /api/warmups/adaptive-routine`: Request an AI-generated daily routine based on user's current state and history.
*   **Progress Tracking:**
    *   `GET /api/progress/scores`: Retrieve historical "Brain Readiness Scores".
    *   `GET /api/progress/metrics`: Retrieve specific progress metrics (reaction time, focus consistency, etc.).
*   **Gamification:**
    *   `GET /api/gamification/status`: Retrieve user's XP, rank, and streak status.

### 4.3. Game Logic Engine
*   Implement the core logic, scoring mechanisms, and variations for each mini-game on the backend to ensure fair play, consistency, and prevent client-side manipulation.
*   Handle the generation of game parameters (e.g., number of targets, sequence length, distraction types) for each warm-up instance.

### 4.4. AI Integration Module
This module orchestrates the AI functionalities:
*   **User State Analyzer:** Processes historical `game_results`, `progress_metrics`, and potentially user-reported data (e.g., fatigue level, hours of sleep) to infer the user's current cognitive/physical state.
    *   Algorithm: Rule-based system combined with statistical trend analysis. Example: Declining reaction times + low sleep input -> flag as fatigued.
*   **Routine Generator:** Based on the analyzed user state and the selected mode, it constructs a personalized sequence of 3-5 warm-up modules for the daily routine.
    *   Logic: Prioritize modules addressing identified weaknesses or reinforcing strengths, adjusting module duration as needed.
*   **Difficulty Adapter:** Dynamically adjusts the challenge level of individual games.
    *   Real-time Adjustment: Modifies game parameters (e.g., target speed, distraction intensity, memory items) during a game session based on immediate user performance.
    *   Long-term Adjustment: Adjusts baseline starting difficulties for warm-ups based on the user's aggregated historical performance.
*   **Voice Coach Orchestrator:** Triggers appropriate voice prompts (`AI Voice Mode`) based on game events, user performance, and routine progression.

### 4.5. Data Processing & Analytics
*   Processes raw game scores and session data to calculate the overall "Brain Readiness Score" and update individual progress metrics.
*   Aggregates data for progress tracking and historical analysis.

### 4.6. Authentication & Authorization
*   **JWT (JSON Web Tokens):** For secure, stateless user authentication. Tokens will be issued upon login and validated for subsequent API requests.
*   **Password Hashing:** `bcrypt` will be used to securely hash and salt user passwords.
*   **Role-Based Access Control (RBAC):** (If admin features are added later) Middleware to restrict access to certain endpoints based on user roles.

## 5. Database (SQLite)

### 5.1. Database System
*   **SQLite:** Chosen for its simplicity, zero-configuration, and embedded nature. It's suitable for single-user or small-scale applications where local file-based storage is sufficient. It can be easily migrated to a more robust RDBMS (e.g., PostgreSQL) if scalability requirements increase.

### 5.2. Schema Design
*   **`users` Table:**
    *   `id` (INTEGER PRIMARY KEY)
    *   `username` (TEXT UNIQUE NOT NULL)
    *   `password_hash` (TEXT NOT NULL)
    *   `email` (TEXT UNIQUE)
    *   `created_at` (DATETIME DEFAULT CURRENT_TIMESTAMP)
    *   `last_login` (DATETIME)
*   **`warmup_sessions` Table:**
    *   `id` (INTEGER PRIMARY KEY)
    *   `user_id` (INTEGER NOT NULL, FOREIGN KEY REFERENCES users(id))
    *   `mode` (TEXT NOT NULL, e.g., 'cognitive', 'physical')
    *   `start_time` (DATETIME NOT NULL)
    *   `end_time` (DATETIME)
    *   `brain_readiness_score_json` (TEXT, JSON blob for detailed Focus, Reaction, Memory, Stability scores)
    *   `routine_config_json` (TEXT, JSON blob detailing the specific warm-ups and their parameters for the session)
*   **`game_results` Table:**
    *   `id` (INTEGER PRIMARY KEY)
    *   `session_id` (INTEGER NOT NULL, FOREIGN KEY REFERENCES warmup_sessions(id))
    *   `game_type` (TEXT NOT NULL, e.g., 'reaction_grid', 'context_switching')
    *   `score` (INTEGER)
    *   `duration_ms` (INTEGER)
    *   `accuracy_percentage` (REAL)
    *   `difficulty_level` (TEXT/INTEGER)
    *   `game_parameters_json` (TEXT, JSON blob for game-specific data like variations used, targets, etc.)
    *   `completed_at` (DATETIME DEFAULT CURRENT_TIMESTAMP)
*   **`progress_metrics` Table:**
    *   `id` (INTEGER PRIMARY KEY)
    *   `user_id` (INTEGER NOT NULL, FOREIGN KEY REFERENCES users(id))
    *   `metric_type` (TEXT NOT NULL, e.g., 'reaction_time_avg', 'focus_consistency', 'fatigue_level', 'sleep_hours')
    *   `value` (REAL/INTEGER)
    *   `date` (DATE NOT NULL)
    *   `source` (TEXT, e.g., 'warmup_session', 'user_input')
*   **`gamification` Table:**
    *   `user_id` (INTEGER PRIMARY KEY, FOREIGN KEY REFERENCES users(id))
    *   `xp` (INTEGER DEFAULT 0)
    *   `rank` (TEXT DEFAULT 'Newbie')
    *   `streak_count` (INTEGER DEFAULT 0)
    *   `last_streak_date` (DATE)
    *   `achievements_json` (TEXT, JSON blob for a list of earned achievements)
*   **`warmup_definitions` Table (Configuration for games):**
    *   `id` (INTEGER PRIMARY KEY)
    *   `name` (TEXT UNIQUE NOT NULL)
    *   `mode` (TEXT NOT NULL, e.g., 'cognitive', 'physical', 'general')
    *   `description` (TEXT)
    *   `base_config_json` (TEXT, JSON blob for default game parameters)

## 6. AI/ML Components (Detailed)

### 6.1. User State Detection
*   **Inputs:** `progress_metrics` (trends in reaction time, focus consistency), `game_results` (error rates, speed inconsistencies), `user_input` (optional self-reported fatigue, sleep hours correlation).
*   **Logic:** A rule-based inference engine, potentially augmented with simple regression analysis for trends. For example:
    *   If `reaction_time_avg` increases by X% over the last 3 sessions AND `sleep_hours` (if recorded) is below Y, then infer "Fatigue".
    *   If `context_switching_accuracy` drops AND `focus_tracking_errors` increase, then infer "Distracted".
*   **Output:** Categorical user state (e.g., "Optimal", "Fatigued", "Distracted", "Stressed", "Memory Weak").

### 6.2. Adaptive Routine Generation
*   **Inputs:** `user_id`, `selected_mode`, `current_user_state` (from User State Detection).
*   **Logic:** Selects a sequence of 3-5 warm-up modules from `warmup_definitions` based on the user's mode and current state.
    *   Example: If `current_user_state` is "Fatigued" in "Physical Worker Mode", prioritize `Breathing + Body Activation`, `Peripheral Vision Test` (to boost alertness), and `Decision Reflex` (for quick decision-making).
    *   Ensure variety over time to prevent monotony.
*   **Output:** An ordered list of `warmup_definitions.id` and their specific `game_parameters_json` for the session.

### 6.3. Dynamic Difficulty Adjustment
*   **Inputs:** Real-time game performance (accuracy, speed, errors) within a `warmup_session`, historical `game_results` for the specific game type.
*   **Logic:**
    *   **In-Game Adjustment:** For games like `Reaction Grid`, if the user achieves X% accuracy and Y speed, increase target count or decrease display time for the next sub-round. If performance drops, maintain or slightly decrease difficulty.
    *   **Session-to-Session Adjustment:** For games like `Working Memory`, if the user consistently recalls sequences of length N, the next session might start with length N+1. If they struggle, it might revert to N.
*   **Output:** Modified `game_parameters_json` for subsequent game instances or future sessions.

### 6.4. AI Voice Mode
*   **Implementation:** Utilizes pre-recorded audio files for common phrases. For more dynamic phrases, integration with a Text-to-Speech (TTS) API (e.g., Google Cloud Text-to-Speech, AWS Polly) could be considered.
*   **Triggering:** Backend logic determines when to trigger specific voice prompts:
    *   **Start of routine:** "Ready in 30 seconds, let's go!"
    *   **During a game:** "Tập trung hơn", "Tốc độ tốt!", "Cố gắng thêm một chút."
    *   **Breathing exercises:** "Hít sâu, thở ra chậm."
    *   **End of routine:** "Hoàn thành xuất sắc!"

## 7. Gamification System

### 7.1. XP (Experience Points)
*   **Earning:** Award XP for completing warm-up sessions, achieving high scores, maintaining streaks, and hitting performance milestones.
*   **Calculation:** XP = (Base XP per session) + (Bonus XP for high score) + (Streak Bonus).

### 7.2. Ranking System
*   **Ranks:** Define a series of ranks (e.g., Newbie, Focus Level 1-5, Reflex Rank 1-3, Flow Master, Brain Champion) based on cumulative XP.
*   **Progression:** Users unlock new ranks as they accumulate XP.

### 7.3. Streaks
*   **Tracking:** Record the number of consecutive days a user completes a warm-up routine.
*   **Rewards:** Provide XP bonuses or special achievements for reaching streak milestones (e.g., 7-day streak, 30-day streak).

### 7.4. Achievements
*   **Definition:** Specific, challenging goals that users can achieve (e.g., "15 ngày vào flow dưới 5 phút" - achieve a "Ready for Deep Work" score in under 5 minutes for 15 consecutive days, "Flawless Reflex" - achieve 100% accuracy in Reaction Grid at max difficulty).
*   **Display:** Achievements are displayed in the user's profile.

## 8. Deployment and Operations

### 8.1. Development Environment
*   Standard Node.js development environment with Next.js CLI and project dependencies.
*   Version Control: Git.

### 8.2. Production Deployment (Considerations)
*   **Frontend (Next.js):** Can be deployed to platforms like Vercel (for serverless functions and SSR/SSG), Netlify, or as static files on any web server.
*   **Backend (Node.js):** Can be deployed to cloud platforms such as AWS EC2, Google Cloud Run, Heroku, or a Virtual Private Server (VPS).
*   **Database (SQLite):** For a single-user or local deployment, SQLite can reside within the backend server's file system. For potential multi-user scaling, a migration to a managed cloud database (e.g., AWS RDS PostgreSQL, Google Cloud SQL) would be necessary.
*   **Monitoring & Logging:** Implement logging for application errors, API requests/responses, and critical user actions (anonymized for privacy). Utilize tools like Winston for Node.js logging.

## 9. Security Considerations

*   **Authentication & Authorization:** Use JWTs for stateless authentication. Implement proper authorization checks on all protected API routes.
*   **Password Security:** Store hashed passwords using `bcrypt` with a strong salt. Never store plain-text passwords.
*   **Data in Transit:** Enforce HTTPS/SSL for all communications between the frontend and backend to encrypt data in transit.
*   **Input Validation:** Implement comprehensive server-side input validation (`joi`, `express-validator`) to prevent common vulnerabilities like SQL injection, XSS, and broken authentication.
*   **API Security:** Implement rate limiting to prevent brute-force attacks and abuse. Configure CORS policies correctly.
*   **Error Handling:** Implement robust error handling to prevent sensitive information leakage in production environments.

## 10. Future Enhancements (Roadmap)

*   **Multi-User Support:** Allow multiple users to create accounts and track their individual progress.
*   **Wearable Integration:** Integrate with smartwatches or fitness trackers to pull sleep data, heart rate, or stress levels for more accurate AI state detection.
*   **Advanced AI/ML:** Implement more sophisticated machine learning models for predictive analysis of fatigue, stress, and optimal warm-up routines.
*   **Community Features:** Leaderboards, challenges, and shared progress with friends (optional).
*   **Native Mobile Applications:** Develop iOS and Android applications for a more integrated mobile experience.
*   **Personalized Audio:** Allow users to upload or select custom background music/sounds for breathing exercises.