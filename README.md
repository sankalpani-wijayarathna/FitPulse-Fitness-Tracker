# 💜 FitPulse – Fitness Tracker

A personal fitness web application where users can create their own account, log in, and track workouts, calories, water intake, BMI and weight progress. Built with **React**, **PHP** and **MySQL**, with a soft pastel design and light/dark mode.

## ✨ Features

| Module | What it does |
|---|---|
| **User management** | Register, log in/out, edit profile, change password. Each user only sees their own data. |
| **Dashboard** | Wellness score, daily steps, calories burned, water intake, workout time, current weight, weekly activity chart, streaks. |
| **Workouts** | Browse exercises by category (Cardio, Strength, Flexibility), record workouts with duration, create and delete personal workout plans. |
| **BMI calculator** | Calculates BMI from height (cm) and weight (kg) and shows the standard category. |
| **Calorie tracker** | Add foods from a built-in food database or manually, and see calories consumed vs. burned. |
| **Water tracker** | Set a daily goal, log intake, and watch progress fill an animated bottle. |
| **Progress** | Weight trend chart, weekly and monthly activity charts, this week vs. last week, goal progress cards. |

## 🛠 Tech stack

- **Frontend:** React 18, Vite, plain CSS (CSS variables for light/dark themes)
- **Backend:** PHP 8 (PDO), session-based authentication
- **Database:** MySQL / MariaDB

## 📁 Project structure

```
fitpulse/
├── index.html          # Built React frontend (ready to run)
├── api/
│   ├── db.php          # Database connection settings
│   └── index.php       # Registration, login and all CRUD actions
├── schema.sql          # Database tables
└── fitpulse-source/    # Editable React source code (Vite project)
```

## 🚀 Getting started (XAMPP)

1. Install [XAMPP](https://www.apachefriends.org/) and start **Apache** and **MySQL**.
2. Copy the contents of this repository into `C:\xampp\htdocs\fitpulse\` (so `index.html` sits directly inside `fitpulse`).
3. Open `http://localhost/phpmyadmin`, choose **Import**, select `schema.sql`, and click **Go**.
4. If your MySQL root user has a password, update it in `api/db.php`.
5. Open **http://localhost/fitpulse/** and register a new account.

No Apache? From the project folder run `php -S localhost:8000` and open http://localhost:8000 (MySQL must be running and `schema.sql` imported).

## 🧑‍💻 Frontend development

```bash
cd fitpulse-source
npm install
npm run dev      # http://localhost:5173 (API requests are proxied to http://localhost/fitpulse)
npm run build    # then copy the built page into the project root as index.html
```

## 🔌 API overview

All requests are `POST` to `api/index.php?a=<action>` with a JSON body, and return `{ "state": ... }` or `{ "error": "..." }`.

| Group | Actions |
|---|---|
| Auth | `register`, `login`, `logout`, `me` |
| Workouts | `workout_add`, `workout_del`, `plan_add`, `plan_del` |
| Food & water | `food_add`, `food_del`, `water_add`, `water_reset` |
| Progress | `weight_add`, `steps_set` |
| Settings | `goal_set`, `profile_update`, `password_change` |

## 🔒 Security notes

- Passwords are hashed with `password_hash()` and verified with `password_verify()`.
- All database queries use prepared statements (protection against SQL injection).
- Every query is restricted to the logged-in user's ID.
- Sessions use HttpOnly cookies and the session ID is regenerated on login.
- Before deploying publicly: use HTTPS, create a dedicated MySQL user instead of `root`, and don't commit real database passwords.

## 🗺 Roadmap

- AI coach screen and personalised insights
- Editing existing workout and food entries
- Daily history view for calories and water
- Email verification and password reset

## 📄 License

Free to use for learning and personal projects.
