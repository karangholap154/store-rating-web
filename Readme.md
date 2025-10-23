# 🏪 Store Rating Web App

A full-stack web application that allows users to rate stores, store owners to view their ratings, and admins to manage statistics — built using **React, Express, and PostgreSQL**.

---

## 🚀 Tech Stack

**Frontend:**

* React.js (Vite)
* Tailwind CSS
* Axios
* React Router DOM

**Backend:**

* Node.js
* Express.js
* PostgreSQL + Sequelize ORM
* JWT Authentication
* dotenv for environment variables
* bcrypt for password hashing

---

## ⚙️ Features

| Role               | Features                                           |
| ------------------ | -------------------------------------------------- |
| 👥 **User**        | Register & login, browse stores, rate stores       |
| 🏪 **Store Owner** | View store ratings, see who rated their store      |
| 👑 **Admin**       | Dashboard showing total users, stores, and ratings |
| 🔐 **All Users**   | Update password, logout securely                   |

---

## 🔑 Test Credentials

| Role       | Email              | Password       |
| ---------- | ------------------ | -------------- |
| 👑 Admin   | `john@example.com` | `Password@123` |
| 🏪 Owner   | `jane@example.com` | `Pass@123`     |
| 🙋‍♂️ User | `karan@gmail.com`  | `1234`         |

---

## 🗂️ Folder Structure

```
store-rating-web/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middlewares/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   └── utils/
│   │       └── index.js
│   ├── .env
│   ├── package.json
│   └── ...
└── frontend/
    ├── src/
    │   ├── pages/
    │   ├── components/
    │   ├── services/
    │   └── App.jsx
    ├── package.json
    └── ...
```

---

## ⚙️ Environment Variables

Create a `.env` file inside the backend folder:

```env
PORT=4000
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=your_password
DB_NAME=store_rating_db
JWT_SECRET=your_jwt_secret
```

---

## 🧠 Run Locally

### 1️⃣ Backend

```bash
cd backend
npm install
npm run dev
```

### 2️⃣ Frontend

```bash
cd frontend
npm install
npm run dev
```

Then open:
🌐 `http://localhost:5173`

---

## 🌩️ Deployment

### 🚀 Backend (Render)

1. Create a free account on [Render.com](https://render.com/).
2. Click **“New Web Service”** → Connect your GitHub repo → Select backend folder.
3. Environment → Add variables from `.env`.
4. Start command: `npm start`
5. Build command: `npm install`

### 💻 Frontend (Vercel)

1. Push your code to GitHub.
2. Go to [Vercel.com](https://vercel.com/).
3. Import your frontend folder.
4. Set environment variable:

   ```
   VITE_API_URL=https://your-backend.onrender.com/api
   ```
5. Deploy — and your app is live 🎉

---

