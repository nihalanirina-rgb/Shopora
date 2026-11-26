# 🛍️ Shopora – Full Stack E-Commerce Platform

**Shopora** is a full-stack e-commerce web application built to provide a smooth and convenient online shopping experience. The project focuses on modern web development, backend API integration, database management, and secure user authentication.

## ✨ Features

- User registration and login
- User authentication and authorization
- Product browsing and management
- Shopping cart functionality
- Order management
- RESTful API integration
- MongoDB database integration

*Only keep features that are actually implemented in your current project. You can add more as development progresses.*

## 🛠️ Tech Stack

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3

### Backend
- Node.js
- Express.js
- REST APIs
- JWT Authentication
- bcrypt password hashing

### Database
- MongoDB
- Mongoose

### Development Tools
- Git and GitHub
- Postman
- Visual Studio Code

## 📁 Project Structure

```text
Shopora/
│
├── frontend/
│   ├── public/
│   ├── src/
│   └── package.json
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── package.json
│   └── server.js
│
├── .gitignore
└── README.md
```



## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the project

```bash
cd Shopora
```

### 3. Setup the backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder and configure:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
EMAIL_USER=your_email
EMAIL_PASS=your_email_app_password
```

Use only the variables required by your application.

Start the backend using the script configured in your `backend/package.json`, for example:

```bash
npm run dev
```

### 4. Setup the frontend

Open another terminal:

```bash
cd Shopora/frontend
npm install
npm run dev
```

Open the local URL displayed in your terminal.



## 🚀 Future Improvements

- Payment gateway integration
- Product search and filtering
- Wishlist functionality
- Product reviews and ratings
- Order tracking
- Admin dashboard
- Responsive UI improvements

## 👨‍💻 Author

**Rina Nihalani*

Full Stack Web Development | MERN Stack
