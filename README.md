# TradZen Dashboard – Stock Trading User Interface

This is the **authenticated dashboard** for TradZen, a stock trading web app. Built with **React.js**, **Material UI**, and **Chart.js**, it allows users to view their portfolio, track holdings, and manage funds using **Razorpay (test mode)** integration.

---

## 🚀 Live App

🔗 [Open site](https://tradzen-frontend-1.onrender.com/)  
⚠️ _Note: May take a few seconds to load due to Render free-tier cold start._

---

## 🛠 Tech Stack

- **React.js** – Frontend framework
- **MUI (Material UI)** – UI components and design system
- **Chart.js** – For rendering user-friendly data visualizations
- **Axios** – For making HTTP requests
- **React Router DOM** – Frontend routing
- **React Toastify** – Toast notifications
- **React Cookie** – Managing JWT tokens stored in HTTP-only cookies
- **Razorpay (test mode)** – For simulating fund addition

---

## ✨ Features

- Authenticated dashboard with JWT and secure cookies
- Razorpay integration (test mode) for adding virtual funds
- Holdings and transaction history view
- Interactive charts using Chart.js
- Toast messages for feedback (success/failure)
- Responsive design with Material UI

---

## 🔧 Installation

1. Clone the repo:

```bash
git clone https://github.com/sarthak-jangid/tradzen-dashboard.git

cd tradzen-dashboard

npm install

npm run dev

## ⚙️ Backend URL

The dashboard reads its backend and public frontend URLs from `VITE_API_URL`
and `VITE_FRONTEND_URL`. Copy `.env.example` to `.env` and set the URLs for
your environment. For local development, use:

```env
VITE_API_URL=http://localhost:3002
VITE_FRONTEND_URL=http://localhost:5174
```

Restart the Vite development server after changing `.env`.

## 🔗 Related Repositories

- 🔧 [TradZen Backend (Node.js + Express + MongoDB)](https://github.com/sarthak-jangid/tradzen-backend) *(API, auth, and database)*
- 📊 [TradZen Dashboard (React.js + MUI + Razorpay)](https://github.com/sarthak-jangid/tradzen-dashboard) *(authenticated user dashboard)*
- 🌐 [TradZen Frontend (This Repo)](https://github.com/sarthak-jangid/tradzen-frontend)  *(public site)*
```
