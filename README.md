# ✦ BlogSpace — Full Stack Blogging Platform

A modern full-stack blogging platform built with **React**, **Node.js**, **Express**, and **MongoDB**. Users can register, login, create posts, and interact through comments.

---

## 🚀 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 19, React Router, Axios |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Auth | JWT (JSON Web Tokens), bcryptjs |
| Styling | Custom CSS (Dark Theme) |

---

## ✨ Features

- 🔐 User Registration & Login with JWT Authentication
- 📝 Create, Edit, Delete Blog Posts
- 💬 Comment Section for User Interaction
- 🛡️ Protected Routes (only owners can edit/delete)
- 🌑 Modern Dark UI with Gradient Accents
- 📱 Fully Responsive Design

---

## 📁 Project Structure

```
Blog/
├── backend/
│   ├── config/
│   │   └── db.js              # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js  # Register & Login logic
│   │   ├── postController.js  # Post CRUD
│   │   └── commentController.js # Comment CRUD
│   ├── middleware/
│   │   └── auth.js            # JWT middleware
│   ├── models/
│   │   ├── User.js
│   │   ├── Post.js
│   │   └── Comment.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── posts.js
│   │   └── comments.js
│   ├── .env
│   └── server.js
└── frontend/
    └── src/
        ├── App.jsx
        ├── AuthContext.jsx
        ├── api.js
        ├── Navbar.jsx
        ├── Home.jsx
        ├── Login.jsx
        ├── Register.jsx
        ├── PostDetail.jsx
        ├── PostForm.jsx
        └── index.css
```

---

## ⚙️ Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) v18+
- [MongoDB](https://www.mongodb.com/) v7+

---

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/727725eucs610-madhan/Blog.git
cd Blog
```

---

### 2️⃣ Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside `backend/`:

```env
MONGO_URI=mongodb://localhost:27017/blogdb
JWT_SECRET=your_super_secret_jwt_key
PORT=5000
```

Start the backend:

```bash
npm run dev
```

> Server runs on **http://localhost:5000**

---

### 3️⃣ Frontend Setup

```bash
cd frontend
npm install
npm start
```

> App runs on **http://localhost:3000**

---

### 4️⃣ Start MongoDB

```bash
# Windows
& "C:\Program Files\MongoDB\Server\7.0\bin\mongod.exe" --dbpath "C:\data\db"
```

> No need to create database manually — MongoDB creates `blogdb` automatically!

---

## 🔗 API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login user |

### Posts
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/posts` | No | Get all posts |
| GET | `/api/posts/:id` | No | Get single post |
| POST | `/api/posts` | ✅ Yes | Create post |
| PUT | `/api/posts/:id` | ✅ Yes | Update post |
| DELETE | `/api/posts/:id` | ✅ Yes | Delete post |

### Comments
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/comments/:postId` | No | Get comments |
| POST | `/api/comments/:postId` | ✅ Yes | Add comment |
| DELETE | `/api/comments/:id` | ✅ Yes | Delete comment |

---

## 🖥️ Screenshots

> Register → Login → Create Post → Comment → Done!

---

## 👨‍💻 Author

**Madhan** — [@727725eucs610-madhan](https://github.com/727725eucs610-madhan)

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
