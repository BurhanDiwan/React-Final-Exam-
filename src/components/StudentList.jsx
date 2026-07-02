import React, { useEffect, useState, useMemo } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import {
  fetchStudents,
  setSearchQuery,
  setFilterClass,
  setSortBy,
  deleteStudent
} from '../store/slices/studentSlice';
import StudentDetails from './StudentDetails';

const StudentList = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const {
    students,
    loading,
    error,
    searchQuery,
    filterClass,
    sortBy
  } = useSelector((state) => state.students);

  const [selectedStudent, setSelectedStudent] = useState(null);
  const [viewMode, setViewMode] = useState('table');

  useEffect(() => {
    dispatch(fetchStudents());
  }, [dispatch]);

  const availableClasses = useMemo(() => {
    const classes = students.map((s) => s.class).filter(Boolean);
    return ['All', ...Array.from(new Set(classes))];
  }, [students]);

  const filteredAndSortedStudents = useMemo(() => {
    let result = [...students];

    if (filterClass !== 'All') {
      result = result.filter((s) => s.class === filterClass);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (s) =>
          (s.name && s.name.toLowerCase().includes(q)) ||
          (s.rollNumber && s.rollNumber.toLowerCase().includes(q)) ||
          (s.class && s.class.toLowerCase().includes(q))
      );
    }

    result.sort((a, b) => {
      if (sortBy === 'name') {
        return (a.name || '').localeCompare(b.name || '');
      } else if (sortBy === 'rollNumber') {
        const numA = parseInt(a.rollNumber, 10);
        const numB = parseInt(b.rollNumber, 10);
        if (!isNaN(numA) && !isNaN(numB)) {
          return numA - numB;
        }
        return (a.rollNumber || '').localeCompare(b.rollNumber || '');
      }
      return 0;
    });

    return result;
  }, [students, filterClass, searchQuery, sortBy]);

  const handleDelete = (id, e) => {
    e.stopPropagation();
    if (window.confirm('Are you sure you want to delete this student?')) {
      dispatch(deleteStudent(id));
    }
  };

  return (
    <div className="container py-4">
      {/* Page Header */}
      <div className="d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-3 mb-4">
        <div>
          <h4 className="fw-bold text-dark mb-1">Students</h4>
          <p className="text-secondary small mb-0">Manage student directory, search, and edit records.</p>
        </div>
        <div>
          <button
            className="btn btn-primary rounded-3 px-3 py-2 fw-medium btn-sm d-flex align-items-center gap-1.5"
            onClick={() => navigate('/add-student')}
          >
            <i className="bi bi-plus-lg"></i>
            Add Student
          </button>
        </div>
      </div>

      {/* Control Toolbar */}
      <div className="card-minimal p-3 mb-4">
        <div className="row g-3 align-items-center">
          {/* Search */}
          <div className="col-md-4">
            <div className="input-group">
              <span className="input-group-text bg-white border-end-0 text-muted">
                <i className="bi bi-search"></i>
              </span>
              <input
                type="text"
                className="form-control border-start-0 ps-0 shadow-none"
                placeholder="Search by name or roll no..."
                value={searchQuery}
                onChange={(e) => dispatch(setSearchQuery(e.target.value))}
              />
            </div>
          </div>

          {/* Filter Class */}
          <div className="col-md-3">
            <div className="d-flex align-items-center gap-2">
              <span className="text-muted small text-nowrap">Class:</span>
              <select
                className="form-select shadow-none"
                value={filterClass}
                onChange={(e) => dispatch(setFilterClass(e.target.value))}
              >
                {availableClasses.map((cls) => (
                  <option key={cls} value={cls}>
                    {cls === 'All' ? 'All Classes' : `Class ${cls}`}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Sort By */}
          <div className="col-md-3">
            <div className="d-flex align-items-center gap-2">
              <span className="text-muted small text-nowrap">Sort:</span>
              <select
                className="form-select shadow-none"
                value={sortBy}
                onChange={(e) => dispatch(setSortBy(e.target.value))}
              >
                <option value="name">Name (A-Z)</option>
                <option value="rollNumber">Roll Number</option>
              </select>
            </div>
          </div>

          {/* View Switcher */}
          <div className="col-md-2 text-md-end">
            <div className="btn-group border rounded-3 overflow-hidden" role="group">
              <button
                type="button"
                className={`btn btn-sm ${viewMode === 'table' ? 'btn-secondary' : 'btn-white text-muted'}`}
                onClick={() => setViewMode('table')}
              >
                <i className="bi bi-list-task"></i>
              </button>
              <button
                type="button"
                className={`btn btn-sm ${viewMode === 'grid' ? 'btn-secondary' : 'btn-white text-muted'}`}
                onClick={() => setViewMode('grid')}
              >
                <i className="bi bi-grid"></i>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Error State */}
      {error && (
        <div className="alert alert-danger border-0 rounded-3 d-flex align-items-center justify-content-between mb-4">
          <div className="small">{error}</div>
          <button className="btn btn-outline-danger btn-sm" onClick={() => dispatch(fetchStudents())}>
            Retry
          </button>
        </div>
      )}

      {/* Loading State */}
      {loading ? (
        <div className="text-center py-5">
          <div className="spinner-border spinner-border-sm text-secondary" role="status"></div>
          <p className="mt-2 text-muted small">Loading students...</p>
        </div>
      ) : filteredAndSortedStudents.length === 0 ? (
        <div className="card-minimal text-center p-5 my-3">
          <p className="text-muted mb-2">No students found.</p>

          {(searchQuery || filterClass !== 'All') && (
            <button
              className="btn btn-outline-secondary btn-sm rounded-3 mt-2"
              onClick={() => {
                dispatch(setSearchQuery(''));
                dispatch(setFilterClass('All'));
              }}
            >
              Clear Filters
            </button>
          )}
        </div>
      ) : viewMode === 'table' ? (
        /* Table View */
        <div className="card-minimal overflow-hidden">
          <div className="table-responsive">
            <table className="table-minimal">
              <thead>
                <tr>
                  <th>Roll No</th>
                  <th>Name</th>
                  <th>Class</th>
                  <th>Email</th>
                  <th>Gender</th>
                  <th className="text-end">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredAndSortedStudents.map((student) => (
                  <tr
                    key={student.id}
                    className="cursor-pointer"
                    onClick={() => setSelectedStudent(student)}
                  >
                    <td className="fw-semibold text-secondary">#{student.rollNumber}</td>
                    <td className="fw-semibold text-dark">{student.name}</td>
                    <td>
                      <span className="badge bg-light text-dark border fw-normal px-2 py-1">
                        {student.class}
                      </span>
                    </td>
                    <td className="text-muted small">{student.email || '—'}</td>
                    <td className="text-muted small">{student.gender || '—'}</td>
                    <td className="text-end">
                      <div className="d-inline-flex gap-1" onClick={(e) => e.stopPropagation()}>
                        <button
                          className="btn btn-sm btn-light border text-secondary px-2.5 py-1"
                          onClick={() => setSelectedStudent(student)}
                          title="View"
                        >
                          <i className="bi bi-eye"></i>
                        </button>
                        <button
                          className="btn btn-sm btn-light border text-secondary px-2.5 py-1"
                          onClick={() => navigate(`/edit-student/${student.id}`)}
                          title="Edit"
                        >
                          <i className="bi bi-pencil"></i>
                        </button>
                        <button
                          className="btn btn-sm btn-light border text-danger px-2.5 py-1"
                          onClick={(e) => handleDelete(student.id, e)}
                          title="Delete"
                        >
                          <i className="bi bi-trash"></i>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        /* Grid View */
        <div className="row g-3">
          {filteredAndSortedStudents.map((student) => (
            <div key={student.id} className="col-md-6 col-lg-4">
              <div
                className="card-minimal card-minimal-hover p-3.5 cursor-pointer h-100 d-flex flex-column"
                onClick={() => setSelectedStudent(student)}
              >
                <div className="d-flex justify-content-between align-items-start mb-2">
                  <div>
                    <h6 className="fw-bold mb-0 text-dark">{student.name}</h6>
                    <span className="text-muted small">Roll No: #{student.rollNumber}</span>
                  </div>
                  <span className="badge bg-light text-dark border px-2 py-1 small fw-normal">
                    {student.class}
                  </span>
                </div>

                <div className="text-muted small mb-3 mt-1 flex-grow-1">
                  <div className="text-truncate">
                    <i className="bi bi-envelope me-1.5 opacity-75"></i>
                    {student.email || 'No email'}
                  </div>
                  <div className="text-truncate mt-1">
                    <i className="bi bi-geo-alt me-1.5 opacity-75"></i>
                    {student.address || 'No address'}
                  </div>
                </div>

                <div
                  className="d-flex justify-content-between align-items-center pt-2.5 border-top"
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    className="btn btn-link p-0 text-decoration-none text-primary small fw-medium"
                    onClick={() => setSelectedStudent(student)}
                  >
                    View Details
                  </button>

                  <div className="d-flex gap-1">
                    <button
                      className="btn btn-sm btn-light border text-secondary px-2 py-1"
                      onClick={() => navigate(`/edit-student/${student.id}`)}
                    >
                      <i className="bi bi-pencil"></i>
                    </button>
                    <button
                      className="btn btn-sm btn-light border text-danger px-2 py-1"
                      onClick={(e) => handleDelete(student.id, e)}
                    >
                      <i className="bi bi-trash"></i>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Details Modal */}
      {selectedStudent && (
        <StudentDetails
          student={selectedStudent}
          onClose={() => setSelectedStudent(null)}
        />
      )}
    </div>
  );
};

export default StudentList;
