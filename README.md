# Campus Facility Complaint Management System

A full-stack web application built with **React.js (Vite)**, **Node.js**, **Express.js**, and **MongoDB (Mongoose)** for submitting, tracking, filtering, and managing campus facility complaints.

---

## Features

- **Dashboard**: Real-time statistics (Total, Pending, In Progress, Resolved) and recent complaints list.
- **Submit Complaint**: Form with validation for Student Name, Roll Number, Email, Category (`Classroom`, `Laboratory`, `Library`, `Washroom`, `Electricity`, `Internet`, `Other`), Location, and Description. All new complaints start with status `Pending`.
- **All Complaints**: Search by Roll Number, filter by Category and Status, view details, update status inline, or delete complaints.
- **Complaint Details**: Full complaint view with status update (`Pending`, `In Progress`, `Resolved`) and delete action.

---

## Folder Structure

```text
fsd3-mt2/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── ComplaintForm.jsx
│   │   │   ├── ComplaintList.jsx
│   │   │   └── StatusBadge.jsx
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── SubmitComplaint.jsx
│   │   │   ├── Complaints.jsx
│   │   │   └── ComplaintDetails.jsx
│   │   ├── services/
│   │   │   ├── complaint.service.js
│   │   │   └── dashboard.service.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env.example
│   ├── package.json
│   └── vite.config.js
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   └── Complaint.js
│   ├── controllers/
│   │   ├── complaint.controller.js
│   │   └── dashboard.controller.js
│   ├── routes/
│   │   ├── complaint.routes.js
│   │   └── dashboard.routes.js
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── server.js
│
└── README.md
```

---

## Setup & Installation

### 1. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in `backend/` (or copy from `backend/.env.example`):

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/CampusComplaintDB
```

Start the backend server:

```bash
npm run dev
```

The backend API runs at `http://localhost:5000`.

### 2. Frontend Setup

```bash
cd frontend
npm install
```

Create a `.env` file in `frontend/` (or copy from `frontend/.env.example`):

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend development server:

```bash
npm run dev
```

The frontend runs at `http://localhost:5173`.

### 3. Student Footer Details

Update `STUDENT_NAME` and `STUDENT_ROLL_NUMBER` in `frontend/src/App.jsx` with your Name and Roll Number before submitting.

---

## REST API Endpoints

| Method   | Endpoint              | Description                                                                               |
| :------- | :-------------------- | :---------------------------------------------------------------------------------------- |
| `POST`   | `/api/complaints`     | Submit a new complaint (status defaults to `Pending`)                                     |
| `GET`    | `/api/complaints`     | Get all complaints (supports `rollNumber`, `category`, `status` query params)             |
| `GET`    | `/api/complaints/:id` | Get single complaint details                                                              |
| `PUT`    | `/api/complaints/:id` | Update complaint details or status                                                        |
| `DELETE` | `/api/complaints/:id` | Delete a complaint                                                                        |
| `GET`    | `/api/dashboard`      | Get complaint counts (`total`, `pending`, `inProgress`, `resolved`) and recent complaints |

Backend URL= https://campus-complaint-backend-uguy.onrender.com

Fronted URL= https://campus-complaint-frontend-gpiu.onrender.com/
