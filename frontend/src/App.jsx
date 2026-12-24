import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import SubmitComplaint from './pages/SubmitComplaint';
import Complaints from './pages/Complaints';
import ComplaintDetails from './pages/ComplaintDetails';

// Update these constants with your Name and Roll Number for exam submission
const STUDENT_NAME = 'Akash Yadav';
const STUDENT_ROLL_NUMBER = '2500320100126r';

function App() {
  return (
    <BrowserRouter>
      <div className="app-layout">
        <div className="main-wrapper">
          <Navbar />

          <main className="main-content">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/submit" element={<SubmitComplaint />} />
              <Route path="/complaints" element={<Complaints />} />
              <Route path="/complaints/:id" element={<ComplaintDetails />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>

          <footer className="app-footer">
            <span>Campus Facility Complaint Management System</span>
            <span className="footer-student-info">
              Submitted by: {STUDENT_NAME} | Roll No: {STUDENT_ROLL_NUMBER}
            </span>
          </footer>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
