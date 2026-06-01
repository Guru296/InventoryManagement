# InventoryPro

**InventoryPro** is a full-stack inventory management system designed with a strict, minimalist "architectural blueprint" aesthetic. It features an Obsidian Dark theme, robust data management, and seamless image handling.

![InventoryPro Dashboard Preview](https://inventory-management-theta-red.vercel.app/favicon.png) *(Imagine a sleek dashboard here!)*

## 🚀 Features
- **Strict Aesthetic Design:** Built with semantic Vanilla CSS (no Tailwind). Utilizes an "Obsidian Dark" workspace (`#09090B`) with parchment accents and monospaced data tables, inspired by Bloomberg Terminal and Linear.
- **Product Management:** Full CRUD operations for products. Supports uploading product images directly from your device, converting them to Base64 strings for secure, persistent storage in PostgreSQL without relying on external cloud file storage.
- **Customer & Order Tracking:** Manage clients with real-world formatting (including international phone numbers) and process multi-item orders that automatically calculate totals.
- **Responsive:** Fluid CSS Grid layouts ensure the application scales beautifully from ultra-wide monitors down to tablets.

## 🛠 Tech Stack
- **Frontend:** React, Vite, Axios, Vanilla CSS (Grid/Flexbox)
- **Backend:** Python, FastAPI, SQLAlchemy (ORM), Uvicorn
- **Database:** PostgreSQL (Production), SQLite (Local fallback)
- **Deployment:** Docker, Render (Backend API), Vercel (Frontend Web)

---

## 💻 Getting Started (Local Development)

### 1. Backend Setup (FastAPI)
Navigate to the backend directory and set up your Python environment:
```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
```

Create a `.env` file in the `backend` folder and add your database URL:
```env
DATABASE_URL=sqlite:///./inventory.db
```

Run the backend server:
```bash
uvicorn app.main:app --reload
```
*The API will be available at `http://localhost:8000`. You can view the automatic interactive docs at `http://localhost:8000/docs`.*

### 2. Frontend Setup (React/Vite)
Open a new terminal window, navigate to the frontend directory, and install dependencies:
```bash
cd frontend
npm install
```

Create a `.env` file in the `frontend` folder to point to your local API:
```env
VITE_API_URL=http://localhost:8000
```

Start the development server:
```bash
npm run dev
```

---

## 🐳 Docker Deployment
The backend is fully dockerized for easy production deployment.

1. **Build the Image:**
```bash
cd backend
docker build --platform linux/amd64 -t yourusername/inventory-backend:latest .
```
2. **Push to Docker Hub:**
```bash
docker push yourusername/inventory-backend:latest
```

---

## ☁️ Production Hosting
This repository is pre-configured to be hosted across two services:
1. **Render**: The FastAPI backend runs as a Docker Web Service connected to a managed PostgreSQL database.
2. **Vercel**: The React frontend is deployed as a static site, securely passing the live Render API URL via Vercel's environment variables.
