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

Install backend dependencies:

cd backend
npm install


Setup environment variables:

Create a .env file in backend:

MONGO_URI=your_mongodb_connection_string
PORT=5000


Seed sample data (optional):

node seed.js


Run the backend server:

npm run dev


Open frontend:

Open frontend/index.html in your browser.

Usage

Add a new paper using the form.

Search for papers by typing in the search box.

Delete any paper using the Delete button.

All changes are saved in MongoDB permanently.

Future Improvements

Edit existing papers.

Sort papers by title or author.

Add tags and categories for better search.

Deploy as a live website.

Contributing

Contributions are welcome!

Fork the repo

Create a branch (git checkout -b feature-name)

Commit changes (git commit -m "Add new feature")

Push to the branch (git push origin feature-name)

Open a Pull Request