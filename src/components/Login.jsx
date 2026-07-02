import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { loginUser } from '../store/slices/authSlice';

const Login = () => {
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('admin123');
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector((state) => state.auth);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await dispatch(loginUser({ username, password }));
    if (res.success) {
      navigate('/students');
    }
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-5 col-lg-4">
          <div className="card-minimal p-4">
            <div className="text-center mb-4">
              <span className="bg-primary text-white rounded-3 p-2 px-3 fw-bold fs-5 d-inline-block mb-2">Edu</span>
              <h5 className="fw-bold text-dark mb-0">Sign In</h5>
              <p className="text-muted small">Student Management Portal</p>
            </div>

            {error && (
              <div className="alert alert-danger border-0 rounded-3 small p-2.5 mb-3" role="alert">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label small fw-medium text-secondary">Username</label>
                <input
                  type="text"
                  className="form-control shadow-none"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Username"
                  required
                />
              </div>

              <div className="mb-4">
                <label className="form-label small fw-medium text-secondary">Password</label>
                <input
                  type="password"
                  className="form-control shadow-none"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn btn-primary w-100 rounded-3 py-2 fw-medium btn-sm"
              >
                {loading && <span className="spinner-border spinner-border-sm me-1.5" role="status"></span>}
                Sign In
              </button>
            </form>

            <div className="mt-4 p-3 bg-light rounded-3 text-muted small border">
              <div className="fw-semibold mb-1 text-dark">Demo Credentials:</div>
              <div>Username: <code>admin</code></div>
              <div>Password: <code>admin123</code></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
