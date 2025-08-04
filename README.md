# 🧠 Digital Medix – Mental Health Chatbot

Digital Medix is an AI-powered mental health chatbot that provides personalized emotional support and wellness features to users. It combines therapy-like conversational support with journal tracking, mood analysis, and user anonymity.

---

## 🌟 Features

- 🤖 **AI-Powered Chatbot**: Supports conversations around stress, anxiety, etc.
- 📒 **Mood & Journal Tracking**: Users can write entries and monitor their emotional health.
- 🕵️ **Anonymous Support**: Offers anonymous journaling for private use.
- 🧾 **Multer-Based Uploads**: Supports file uploads with storage configuration.
- 👥 **User Authentication**: Login and signup using Passport.js.
- 🔌 **Modular API**: Backend routes and controller-based architecture.

---

## 🧰 Tech Stack

### 🔙 Backend
- **Node.js**
- **Express.js**
- **MongoDB** with **Mongoose**
- **Passport.js** for authentication
- **Multer** for file uploads

### 🎨 Frontend
- HTML/CSS/JS (React or other frontend files expected in `frontend/` directory)

---

## 🚀 Getting Started

### ✅ Prerequisites

- [Node.js](https://nodejs.org/) (v14+ recommended)
- [MongoDB](https://www.mongodb.com/) (Local or [Atlas](https://www.mongodb.com/cloud/atlas))

### 📦 Installation

1. **Clone the Repository**

```bash
git clone https://github.com/suvesh95/Digital-Medix-Mental-Health-Chatbot-.git
cd Digital-Medix-Mental-Health-Chatbot-
```

2. **Install Backend Dependencies**

```bash
cd backend
npm install
```

3. **Start the Backend Server**

```bash
node server.js
```

> Make sure MongoDB is running or configure MongoDB URI in `backend/database/db.js`.

---

## 📁 Project Structure

```
Digital-Medix-Mental-Health-Chatbot--main/
│
├── backend/
│   ├── config/               # Passport.js setup
│   ├── controller/           # Business logic for journal, mood, user
│   ├── data/                 # Static chatbot responses
│   ├── database/             # MongoDB connection
│   ├── models/               # Mongoose schemas
│   ├── multer/               # File upload configs
│   ├── routes/               # Express API routes
│   ├── server.js             # Main backend entry point
│   └── package.json
│
├── frontend/                 # Frontend files (to be explored)
└── README.md                 # Project overview
```

---

## ⚙️ Environment Variables

Update MongoDB URI or other secrets in a `.env` file (if supported). Or directly modify in `db.js`.

---

## 📤 Deployment

You can deploy this application using platforms like:

- **Render / Railway / Heroku** (backend)
- **Netlify / Vercel** (frontend)

---

## 🧑‍💻 Author

**Suvesh Kumar**  
GitHub: [@suvesh95](https://github.com/suvesh95)

---

## 📜 License

This project is open-source and available under the [MIT License](LICENSE).
