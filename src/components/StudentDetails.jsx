import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { deleteStudent, updateStudent } from '../store/slices/studentSlice';

const StudentDetails = ({ student, onClose }) => {
  const dispatch = useDispatch();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: student.name || '',
    rollNumber: student.rollNumber || '',
    class: student.class || '',
    email: student.email || '',
    gender: student.gender || 'Male',
    address: student.address || ''
  });
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleUpdate = (e) => {
    e.preventDefault();
    dispatch(updateStudent({ id: student.id, ...formData }));
    setIsEditing(false);
  };

  const handleDelete = () => {
    dispatch(deleteStudent(student.id));
    if (onClose) onClose();
  };

  return (
    <div className="modal show d-block" style={{ backgroundColor: 'rgba(15, 23, 42, 0.4)' }}>
      <div className="modal-dialog modal-dialog-centered modal-lg">
        <div className="modal-content border-0 rounded-4 shadow-sm overflow-hidden">
          {/* Header */}
          <div className="modal-header border-bottom px-4 py-3 bg-white">
            <h5 className="modal-title fw-bold text-dark fs-6">
              {isEditing ? 'Edit Student Record' : 'Student Details'}
            </h5>
            <button type="button" className="btn-close shadow-none" onClick={onClose}></button>
          </div>

          {/* Body */}
          <div className="modal-body p-4 bg-white">
            {showDeleteConfirm ? (
              <div className="text-center py-4">
                <i className="bi bi-exclamation-triangle text-danger fs-3 mb-2 d-block"></i>
                <h6 className="fw-bold text-dark">Confirm Deletion</h6>
                <p className="text-muted small mb-4">
                  Are you sure you want to remove <strong>{student.name}</strong>?
                </p>
                <div className="d-flex justify-content-center gap-2">
                  <button className="btn btn-light border btn-sm px-3" onClick={() => setShowDeleteConfirm(false)}>
                    Cancel
                  </button>
                  <button className="btn btn-danger btn-sm px-3" onClick={handleDelete}>
                    Delete
                  </button>
                </div>
              </div>
            ) : isEditing ? (
              <form onSubmit={handleUpdate}>
                <div className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label small fw-medium text-secondary">Full Name</label>
                    <input
                      type="text"
                      className="form-control form-control-sm"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label small fw-medium text-secondary">Roll Number</label>
                    <input
                      type="text"
                      className="form-control form-control-sm"
                      name="rollNumber"
                      value={formData.rollNumber}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label small fw-medium text-secondary">Class</label>
                    <input
                      type="text"
                      className="form-control form-control-sm"
                      name="class"
                      value={formData.class}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label small fw-medium text-secondary">Email</label>
                    <input
                      type="email"
                      className="form-control form-control-sm"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label small fw-medium text-secondary">Gender</label>
                    <select
                      className="form-select form-select-sm"
                      name="gender"
                      value={formData.gender}
                      onChange={handleChange}
                    >
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div className="col-md-6">
                    <label className="form-label small fw-medium text-secondary">Address</label>
                    <input
                      type="text"
                      className="form-control form-control-sm"
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="d-flex justify-content-end gap-2 mt-4 pt-3 border-top">
                  <button
                    type="button"
                    className="btn btn-light border btn-sm px-3"
                    onClick={() => setIsEditing(false)}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary btn-sm px-3">
                    Save Changes
                  </button>
                </div>
              </form>
            ) : (
              <div>
                <div className="d-flex align-items-center gap-3 mb-4 p-3 bg-light rounded-3 border">
                  <div
                    className="rounded-circle bg-secondary text-white fw-bold d-flex align-items-center justify-content-center fs-5"
                    style={{ width: '48px', height: '48px' }}
                  >
                    {student.name ? student.name.charAt(0) : 'S'}
                  </div>
                  <div>
                    <h5 className="mb-0 fw-bold text-dark">{student.name}</h5>
                    <div className="d-flex gap-2 mt-1">
                      <span className="badge bg-white text-secondary border small">Roll No: #{student.rollNumber}</span>
                      <span className="badge bg-white text-secondary border small">Class: {student.class}</span>
                    </div>
                  </div>
                </div>

                <div className="row g-3">
                  <div className="col-md-6">
                    <div className="p-3 border rounded-3 bg-white">
                      <span className="text-muted d-block text-xs uppercase mb-1">Email</span>
                      <strong className="text-dark small">{student.email || '—'}</strong>
                    </div>
                  </div>

                  <div className="col-md-6">
                    <div className="p-3 border rounded-3 bg-white">
                      <span className="text-muted d-block text-xs uppercase mb-1">Gender</span>
                      <strong className="text-dark small">{student.gender || '—'}</strong>
                    </div>
                  </div>

                  <div className="col-12">
                    <div className="p-3 border rounded-3 bg-white">
                      <span className="text-muted d-block text-xs uppercase mb-1">Address</span>
                      <strong className="text-dark small">{student.address || '—'}</strong>
                    </div>
                  </div>
                </div>

                <div className="d-flex justify-content-between align-items-center mt-4 pt-3 border-top">
                  <button
                    className="btn btn-outline-danger btn-sm px-3"
                    onClick={() => setShowDeleteConfirm(true)}
                  >
                    Delete Student
                  </button>

                  <div className="d-flex gap-2">
                    <button
                      className="btn btn-outline-secondary btn-sm px-3"
                      onClick={() => setIsEditing(true)}
                    >
                      Edit Record
                    </button>
                    <button className="btn btn-secondary btn-sm px-3" onClick={onClose}>
                      Close
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDetails;
