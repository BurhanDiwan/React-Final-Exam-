import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { addStudent, updateStudent } from '../store/slices/studentSlice';

const StudentForm = () => {
  const { id } = useParams();
  const isEditMode = Boolean(id);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { students, loading } = useSelector((state) => state.students);

  const [formData, setFormData] = useState({
    name: '',
    rollNumber: '',
    class: '',
    email: '',
    gender: 'Male',
    address: ''
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (isEditMode && students.length > 0) {
      const existingStudent = students.find((s) => String(s.id) === String(id));
      if (existingStudent) {
        setFormData({
          name: existingStudent.name || '',
          rollNumber: existingStudent.rollNumber || '',
          class: existingStudent.class || '',
          email: existingStudent.email || '',
          gender: existingStudent.gender || 'Male',
          address: existingStudent.address || ''
        });
      }
    }
  }, [id, isEditMode, students]);

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Full name is required';
    if (!formData.rollNumber.trim()) newErrors.rollNumber = 'Roll number is required';
    if (!formData.class.trim()) newErrors.class = 'Class is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    if (errors[e.target.name]) {
      setErrors({
        ...errors,
        [e.target.name]: null
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    if (isEditMode) {
      await dispatch(updateStudent({ id, ...formData }));
    } else {
      await dispatch(addStudent({ ...formData, id: Date.now().toString() }));
    }
    navigate('/students');
  };

  return (
    <div className="container py-4">
      <div className="row justify-content-center">
        <div className="col-lg-7">
          <div className="card-minimal p-4">
            <div className="d-flex align-items-center justify-content-between mb-4 border-bottom pb-3">
              <div>
                <h5 className="fw-bold text-dark mb-0">
                  {isEditMode ? 'Update Student' : 'New Student'}
                </h5>
                <p className="text-muted small mb-0 mt-0.5">Enter the student information below.</p>
              </div>
              <button
                type="button"
                className="btn btn-outline-secondary btn-sm rounded-3"
                onClick={() => navigate('/students')}
              >
                Cancel
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="row g-3">
                {/* Name */}
                <div className="col-md-6">
                  <label className="form-label small fw-medium text-secondary">
                    Full Name <span className="text-danger">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    className={`form-control shadow-none ${errors.name ? 'is-invalid' : ''}`}
                    placeholder="e.g. John Doe"
                    value={formData.name}
                    onChange={handleChange}
                  />
                  {errors.name && <div className="text-danger text-xs mt-1">{errors.name}</div>}
                </div>

                {/* Roll Number */}
                <div className="col-md-6">
                  <label className="form-label small fw-medium text-secondary">
                    Roll Number <span className="text-danger">*</span>
                  </label>
                  <input
                    type="text"
                    name="rollNumber"
                    className={`form-control shadow-none ${errors.rollNumber ? 'is-invalid' : ''}`}
                    placeholder="e.g. 101"
                    value={formData.rollNumber}
                    onChange={handleChange}
                  />
                  {errors.rollNumber && <div className="text-danger text-xs mt-1">{errors.rollNumber}</div>}
                </div>

                {/* Class */}
                <div className="col-md-6">
                  <label className="form-label small fw-medium text-secondary">
                    Class / Grade <span className="text-danger">*</span>
                  </label>
                  <input
                    type="text"
                    name="class"
                    className={`form-control shadow-none ${errors.class ? 'is-invalid' : ''}`}
                    placeholder="e.g. 10-A"
                    value={formData.class}
                    onChange={handleChange}
                  />
                  {errors.class && <div className="text-danger text-xs mt-1">{errors.class}</div>}
                </div>

                {/* Email */}
                <div className="col-md-6">
                  <label className="form-label small fw-medium text-secondary">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    className="form-control shadow-none"
                    placeholder="e.g. john@example.com"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>

                {/* Gender */}
                <div className="col-md-6">
                  <label className="form-label small fw-medium text-secondary">Gender</label>
                  <select
                    name="gender"
                    className="form-select shadow-none"
                    value={formData.gender}
                    onChange={handleChange}
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                {/* Address */}
                <div className="col-md-6">
                  <label className="form-label small fw-medium text-secondary">Address</label>
                  <input
                    type="text"
                    name="address"
                    className="form-control shadow-none"
                    placeholder="e.g. 123 Main St"
                    value={formData.address}
                    onChange={handleChange}
                  />
                </div>
              </div>

              {/* Action Buttons */}
              <div className="d-flex justify-content-end gap-2 mt-4 pt-3 border-top">
                <button
                  type="button"
                  className="btn btn-light border btn-sm rounded-3 px-3"
                  onClick={() => navigate('/students')}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="btn btn-primary btn-sm rounded-3 px-4 fw-medium"
                >
                  {loading && <span className="spinner-border spinner-border-sm me-1.5" role="status"></span>}
                  {isEditMode ? 'Update Student' : 'Save Student'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentForm;
