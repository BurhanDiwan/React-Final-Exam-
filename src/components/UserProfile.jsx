import React from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';

const UserProfile = () => {
  const { user } = useSelector((state) => state.auth);

  return (
    <div className="container py-4">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card-minimal p-4">
            <div className="d-flex align-items-center gap-3 mb-4 pb-3 border-bottom">
              <div
                className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center fw-bold fs-4"
                style={{ width: '56px', height: '56px' }}
              >
                {user?.name ? user.name.charAt(0) : 'A'}
              </div>
              <div>
                <h5 className="fw-bold mb-0 text-dark">{user?.name || 'Administrator'}</h5>
                <span className="badge bg-light text-secondary border small mt-1">{user?.role || 'Admin User'}</span>
              </div>
            </div>

            <h6 className="fw-bold text-secondary mb-3">Account Details</h6>
            <div className="row g-3">
              <div className="col-6">
                <div className="p-3 border rounded-3 bg-light">
                  <span className="text-muted d-block text-xs">Username</span>
                  <strong className="text-dark small">{user?.username || 'admin'}</strong>
                </div>
              </div>
              <div className="col-6">
                <div className="p-3 border rounded-3 bg-light">
                  <span className="text-muted d-block text-xs">Role</span>
                  <strong className="text-dark small">{user?.role || 'Administrator'}</strong>
                </div>
              </div>
              <div className="col-12">
                <div className="p-3 border rounded-3 bg-light">
                  <span className="text-muted d-block text-xs mb-1">Permissions</span>
                  <div className="d-flex flex-wrap gap-1.5">
                    <span className="badge bg-white text-dark border">Create</span>
                    <span className="badge bg-white text-dark border">Read</span>
                    <span className="badge bg-white text-dark border">Update</span>
                    <span className="badge bg-white text-dark border">Delete</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 pt-2 text-center">
              <Link to="/students" className="btn btn-outline-secondary btn-sm rounded-3 px-3">
                Back to Students
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
