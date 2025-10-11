# Research Paper Repository

A simple **web application** to manage and browse research papers. Users can **add, delete, and search papers** easily. Built with **Node.js, Express, MongoDB** for the backend and **HTML, CSS, JavaScript** for the frontend.

---

## Features

- Add new research papers with **title, author, and abstract**.  
- Delete existing papers.  
- Search papers by **title or author** in real-time.  
- Responsive **card layout** for easy reading.  
- Fully functional **MongoDB backend** to store data permanently.  

---

## Tech Stack

- **Backend:** Node.js, Express.js, MongoDB (Mongoose)  
- **Frontend:** HTML, CSS, JavaScript  

---

## Installation / Setup

### Prerequisites

- [Node.js](https://nodejs.org/en/download/) installed  
- [MongoDB](https://www.mongodb.com/) (local or Atlas)  
- Git  

### Steps

1. **Clone the repository:**

```bash
git clone git@github.com:juanmoncy011/Research-Repository.git
cd Research-Repository
```

2. **Install backend dependencies:**
```bash
cd backend
npm install
```

3. **Setup environment variables:**
Create a .env file in backend:
```bash
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

4. **Seed sample data (optional):**
```bash
node seed.js
```

5. **Run the backend server:**
```bash
npm run dev
```

6. **Open frontend:**

Open frontend/index.html in your browser.