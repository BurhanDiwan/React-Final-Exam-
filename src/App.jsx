import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import StudentList from './components/StudentList';
import StudentForm from './components/StudentForm';
import UserProfile from './components/UserProfile';
import Login from './components/Login';
import PrivateRoute from './components/PrivateRoute';

const App = () => {
  return (
    <Router>
      <div className="min-vh-100 d-flex flex-column bg-light">
        <Navbar />
        <main className="flex-grow-1">
          <Routes>
            <Route path="/login" element={<Login />} />
            
            <Route
              path="/students"
              element={
                <PrivateRoute>
                  <StudentList />
                </PrivateRoute>
              }
            />
            
            <Route
              path="/add-student"
              element={
                <PrivateRoute>
                  <StudentForm />
                </PrivateRoute>
              }
            />

            <Route
              path="/edit-student/:id"
              element={
                <PrivateRoute>
                  <StudentForm />
                </PrivateRoute>
              }
            />

            <Route
              path="/profile"
              element={
                <PrivateRoute>
                  <UserProfile />
                </PrivateRoute>
              }
            />

            <Route path="*" element={<Navigate to="/students" replace />} />
          </Routes>
        </main>
        <footer className="bg-white border-top py-3 text-center text-muted small mt-auto">
          <div className="container">
            Student Management System &copy; {new Date().getFullYear()} — Powered by React, Redux Toolkit & Bootstrap
          </div>
        </footer>
      </div>
    </Router>
  );
};

export default App;
