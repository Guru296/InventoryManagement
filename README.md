# InventoryPro

<div align="center">
  <img src="https://inventory-management-theta-red.vercel.app/favicon.png" alt="InventoryPro Logo" width="100"/>
  <h3>Enterprise software designed like an architectural blueprint.</h3>
  <p>A highly disciplined, visually robust Inventory Management System built for absolute precision.</p>
</div>

---

## 📖 About the Project

**InventoryPro** is a modern full-stack web application designed to help businesses manage thousands of products, customers, and orders seamlessly without visual noise competing for attention. 

We completely rejected flashy dashboards and generic SaaS templates in favor of a strict **"architectural blueprint"** visual philosophy. Drawing inspiration from Bloomberg Terminals and Notion's discipline, the interface relies on intentional whitespace, powerful typography, and an "Obsidian Dark" workspace (`#09090B`) to make the data itself the primary visual element. Every component exists solely because it serves a purpose.

### 📸 Screenshots
*(Add your screenshots here by replacing these placeholder links!)*
- [Dashboard View](#)
- [Product Grid & Base64 Uploads](#)
- [Order Management](#)

---

## 🚀 Key Features

- **Strict Aesthetic Design:** Built completely with semantic Vanilla CSS (no Tailwind). It features a true near-black workspace, parchment-colored data accents (`#F4F4F3`), monospaced table styling, and a rigid CSS Grid layout for perfect mathematical alignment.
- **Direct Device Image Uploads:** Full CRUD operations for products. Supports uploading product images directly from your device, instantly converting them to Base64 strings for secure, persistent storage in PostgreSQL without the need for external cloud bucket providers.
- **Customer & Order Tracking:** Manage clients with real-world formatting (including international phone numbers) and process multi-item orders that automatically calculate totals.
- **Responsive Architecture:** Fluid CSS Grid layouts ensure the application scales beautifully from ultra-wide enterprise monitors down to tablets.

## 🛠 Tech Stack
- **Frontend:** React, Vite, Axios, Vanilla CSS (Grid/Flexbox)
- **Backend:** Python, FastAPI, Pydantic, SQLAlchemy (ORM), Uvicorn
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
