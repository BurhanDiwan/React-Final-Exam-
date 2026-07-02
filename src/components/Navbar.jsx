import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../store/slices/authSlice';

const Navbar = () => {
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white border-bottom sticky-top py-2.5">
      <div className="container">
        <Link className="navbar-brand d-flex align-items-center fw-bold text-dark fs-5 me-4" to="/students">
          <span className="bg-primary text-white rounded-3 p-1 px-2 me-2 fs-6 fw-semibold">Edu</span>
          <span>Portal</span>
        </Link>

        <button
          className="navbar-toggler border-0 shadow-none"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          {isAuthenticated ? (
            <>
              <ul className="navbar-nav me-auto mb-2 mb-lg-0 gap-1">
                <li className="nav-item">
                  <Link
                    className={`nav-link px-3 py-1.5 rounded-3 text-secondary fw-medium ${
                      location.pathname === '/students' ? 'bg-light text-primary fw-semibold' : ''
                    }`}
                    to="/students"
                  >
                    <i className="bi bi-people me-1.5"></i> Students
                  </Link>
                </li>
                <li className="nav-item">
                  <Link
                    className={`nav-link px-3 py-1.5 rounded-3 text-secondary fw-medium ${
                      location.pathname === '/add-student' ? 'bg-light text-primary fw-semibold' : ''
                    }`}
                    to="/add-student"
                  >
                    <i className="bi bi-plus-circle me-1.5"></i> Add Student
                  </Link>
                </li>
              </ul>

              <div className="d-flex align-items-center gap-3 mt-2 mt-lg-0">
                <Link to="/profile" className="text-decoration-none">
                  <div className="d-flex align-items-center gap-2 px-3 py-1.5 rounded-3 border bg-light text-dark small fw-medium">
                    <i className="bi bi-person text-primary"></i>
                    <span>{user?.name || 'Admin'}</span>
                  </div>
                </Link>
                <button
                  onClick={handleLogout}
                  className="btn btn-outline-secondary btn-sm rounded-3 px-3 py-1.5 font-monospace text-xs"
                >
                  Sign Out
                </button>
              </div>
            </>
          ) : (
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <Link className="btn btn-primary btn-sm rounded-3 px-3 py-1.5 fw-medium" to="/login">
                  Sign In
                </Link>
              </li>
            </ul>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
