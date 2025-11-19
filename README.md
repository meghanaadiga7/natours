# Natours

> **Natours** — a tour booking API and web app (Node/Express/MongoDB).

---

---

## Project Overview

`Natours` is a full-stack project that implements a tour booking platform. It includes:

* A RESTful JSON API (Node.js + Express)
* MongoDB database (Mongoose models)
* Authentication & Authorization (JWT)
* File upload/image processing for tour images

---

## Built With

* Node.js (LTS)
* Express
* MongoDB + Mongoose
* npm
* Webpack / Pug (for views) / Multer (file uploads) / Stripe (payments)

---

## Features

* CRUD operations for tours
* User authentication (signup / login / protect routes)
* Role-based access (admin, lead-guide, user)
* Query filtering, sorting, field limiting & pagination
* Image upload and resizing
* Booking endpoints (simulation or Stripe integration)
* Input validation and sanitization

---

## Getting Started

### Prerequisites

* Node.js (v16+ recommended)
* npm or yarn
* MongoDB (local or Atlas)

### Clone & Install

```bash
# clone the repo
git clone https://github.com/meghanaadiga7/Natours.git
cd Natours

# install dependencies
npm install
# or
# yarn install
```

### Environment Variables

Create a `.env` file in the project root. Example `.env.example`:

```
NODE_ENV=development
PORT=3000
DATABASE=mongodb+srv://<USER>:<PASSWORD>@cluster0.mongodb.net/natours?retryWrites=true&w=majority
DATABASE_PASSWORD=YOUR_DB_PASSWORD
JWT_SECRET=your_jwt_secret_here
JWT_EXPIRES_IN=90d
EMAIL_USERNAME=you@example.com
EMAIL_PASSWORD=your-email-password
```

Replace values with your credentials. If using a local MongoDB, your `DATABASE` string might be `mongodb://localhost:27017/natours`.

### Run the App

```bash
# development (with nodemon if configured)
npm run dev

# production
npm start
```

The server will start on `http://localhost:3000` (or the port set in `.env`).

---

## Available Scripts

Common npm scripts to add/expect in `package.json`:

```json
{
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js",
    "start:prod": "NODE_ENV=production node server.js",
    "lint": "eslint .",
    "test": "jest --runInBand"
  }
}
```

Adjust `server.js`/`app.js` names to match your repo.

---

## Project Structure

> 

```
Natours/
├─ controllers/        # express route handlers
├─ models/             # mongoose models (Tour, User, Review, Booking)
├─ routes/             # express routes
├─ utils/              # utilities: error handling, email, features
├─ public/             # static assets, images, css
├─ views/              # pug templates
├─ config/             # configuration and DB connection
├─ server.js           # app entry point
├─ app.js              # express app setup
├─ package.json
└─ .env.example
```
---
## Contact

Author: **Meghana Adiga**

This project was part of an Udemy Course- Node.js, Express and More: The Complete Bootcamp by Jonas Schmedtmann. It's built with the help of pre existing pug templates for the frontend,while the backend is built from scratch.

---

## Images

<img width="1829" height="994" alt="Screenshot 2025-08-16 100402" src="https://github.com/user-attachments/assets/3a4a9471-2282-4a10-9846-3eda18dd6573" />
<img width="1814" height="982" alt="Screenshot 2025-08-16 100524" src="https://github.com/user-attachments/assets/c4b9eef2-1a6c-49a8-b60c-01e7c48528f9" />
<img width="1666" height="948" alt="Screenshot 2025-08-16 101810" src="https://github.com/user-attachments/assets/29f38ca8-01f5-4a15-be20-bf93f944b91a" />
<img width="1589" height="991" alt="Screenshot 2025-08-16 100706" src="https://github.com/user-attachments/assets/d82c9a2d-0235-4534-9421-44bad7257428" />
