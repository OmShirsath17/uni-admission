import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

const STREAMS = ['Science', 'Commerce', 'Arts', 'Engineering', 'Medicine', 'Law', 'Management'];

const initForm = { name: '', addr: '', stream: 'Engineering', year: 1 };

function DeleteModal({ student, onConfirm, onCancel }) {
  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h3>⚠️ Delete Student</h3>
        <p>
          Are you sure you want to remove <strong style={{ color: 'var(--text-primary)' }}>{student?.name}</strong> from
          the database? This action cannot be undone.
        </p>
        <div className="modal-actions">
          <button className="btn btn-secondary" onClick={onCancel}>Cancel</button>
          <button className="btn btn-danger" onClick={onConfirm} style={{ padding: '10px 20px' }}>
            Delete Student
          </button>
        </div>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const { user, logout } = useAuth();
  const [students, setStudents] = useState([]);
  const [loadingStudents, setLoadingStudents] = useState(true);
  const [form, setForm] = useState(initForm);
  const [submitting, setSubmitting] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const fetchStudents = useCallback(async () => {
    try {
      const { data } = await axios.get('/api/students');
      setStudents(data);
    } catch (err) {
      toast.error('Failed to load students');
    } finally {
      setLoadingStudents(false);
    }
  }, []);

  useEffect(() => { fetchStudents(); }, [fetchStudents]);

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: name === 'year' ? Number(value) : value }));
  };

  const handleAddStudent = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.addr.trim()) {
      toast.error('Name and address are required');
      return;
    }
    setSubmitting(true);
    try {
      const { data } = await axios.post('/api/students', form);
      setStudents((prev) => [data, ...prev]);
      setForm(initForm);
      toast.success(`${data.name} added successfully!`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to add student');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await axios.delete(`/api/students/${deleteTarget._id}`);
      setStudents((prev) => prev.filter((s) => s._id !== deleteTarget._id));
      toast.success(`${deleteTarget.name} removed`);
      setDeleteTarget(null);
    } catch (err) {
      toast.error('Failed to delete student');
    }
  };

  const filtered = students.filter((s) =>
    s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.stream.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.addr.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const streamCounts = students.reduce((acc, s) => {
    acc[s.stream] = (acc[s.stream] || 0) + 1;
    return acc;
  }, {});

  const topStream = Object.entries(streamCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || '—';

  const initials = (name) => name?.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2);

  return (
    <div className="dashboard">
      {/* Topbar */}
      <header className="topbar">
        <div className="topbar-left">
          <div className="topbar-logo">
            <div className="logo-icon">🎓</div>
            <span>UniAdmit</span>
          </div>
          <div className="topbar-divider" />
          <span className="topbar-title">Admission Portal</span>
        </div>
        <div className="topbar-right">
          <div className="user-badge">
            <div className="user-avatar">{initials(user?.name)}</div>
            <div className="user-info">
              <div className="user-name">{user?.name}</div>
              <div className="user-empid">{user?.empid}</div>
            </div>
          </div>
          <button className="btn btn-secondary" onClick={logout} style={{ padding: '8px 16px', fontSize: 13 }}>
            Sign Out
          </button>
        </div>
      </header>

      <main className="main-content">
        {/* Page Header */}
        <div className="page-header">
          <div className="page-header-text">
            <h1>Student Dashboard</h1>
            <p>Manage admissions and student records</p>
          </div>
        </div>

        {/* Stats Row */}
        <div className="stats-row">
          <div className="stat-card">
            <div className="stat-icon">🎓</div>
            <div className="stat-value">{students.length}</div>
            <div className="stat-label">Total Students</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">📚</div>
            <div className="stat-value">{Object.keys(streamCounts).length}</div>
            <div className="stat-label">Active Streams</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">⭐</div>
            <div className="stat-value" style={{ fontSize: 22, paddingTop: 6 }}>{topStream}</div>
            <div className="stat-label">Most Popular Stream</div>
          </div>
        </div>

        {/* Add Student Form */}
        <div className="add-student-card">
          <div className="card-header">
            <div>
              <div className="card-title">Add New Student</div>
              <div className="card-subtitle">Fill in the student admission details below</div>
            </div>
          </div>
          <form onSubmit={handleAddStudent}>
            <div className="form-row form-row-4">
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label>Full Name *</label>
                <input
                  name="name"
                  placeholder="e.g. Aarav Sharma"
                  value={form.name}
                  onChange={handleFormChange}
                  required
                />
              </div>
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label>Address *</label>
                <input
                  name="addr"
                  placeholder="City, State"
                  value={form.addr}
                  onChange={handleFormChange}
                  required
                />
              </div>
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label>Stream</label>
                <select name="stream" value={form.stream} onChange={handleFormChange}>
                  {STREAMS.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label>Year</label>
                <select name="year" value={form.year} onChange={handleFormChange}>
                  {[1, 2, 3, 4, 5].map((y) => (
                    <option key={y} value={y}>Year {y}</option>
                  ))}
                </select>
              </div>
            </div>
            <div style={{ marginTop: 20, display: 'flex', justifyContent: 'flex-end' }}>
              <button
                type="submit"
                className="btn btn-primary"
                disabled={submitting}
                style={{ width: 'auto', minWidth: 160 }}
              >
                {submitting ? (
                  <><span className="loader-ring" style={{ width: 14, height: 14, borderWidth: 2 }}></span> Adding...</>
                ) : '+ Add Student'}
              </button>
            </div>
          </form>
        </div>

        {/* Students Table */}
        <div className="students-card">
          <div className="card-header" style={{ padding: '20px 24px', borderBottom: '1px solid var(--border)' }}>
            <div>
              <div className="card-title">Enrolled Students</div>
              <div className="card-subtitle">{students.length} record(s) in database</div>
            </div>
            <input
              type="text"
              placeholder="🔍  Search by name, stream, address..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                background: 'var(--bg-input)',
                border: '1px solid var(--border)',
                borderRadius: 8,
                padding: '8px 14px',
                color: 'var(--text-primary)',
                fontFamily: 'DM Sans, sans-serif',
                fontSize: 13,
                outline: 'none',
                width: 280,
              }}
            />
          </div>

          <div className="students-table-wrapper">
            {loadingStudents ? (
              <div className="table-loading">
                <div className="loader-ring" style={{ margin: '0 auto', display: 'block' }}></div>
                <p style={{ marginTop: 12 }}>Loading students...</p>
              </div>
            ) : filtered.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">🎓</div>
                <h3>{searchQuery ? 'No results found' : 'No students yet'}</h3>
                <p>{searchQuery ? 'Try a different search term.' : 'Add a student using the form above.'}</p>
              </div>
            ) : (
              <table className="students-table">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Student Name</th>
                    <th>Address</th>
                    <th>Stream</th>
                    <th>Year</th>
                    <th>Added By</th>
                    <th>Date Added</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((student, idx) => (
                    <tr key={student._id}>
                      <td style={{ color: 'var(--text-muted)', fontSize: 12 }}>{idx + 1}</td>
                      <td>
                        <div className="student-name-cell">
                          <div className="student-avatar">{initials(student.name)}</div>
                          <span className="student-name">{student.name}</span>
                        </div>
                      </td>
                      <td style={{ color: 'var(--text-secondary)', maxWidth: 180 }}>
                        <span style={{ display: 'block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                          {student.addr}
                        </span>
                      </td>
                      <td>
                        <span className={`stream-badge stream-${student.stream}`}>{student.stream}</span>
                      </td>
                      <td>
                        <span className="year-badge">
                          <span className="year-dot"></span>
                          Year {student.year}
                        </span>
                      </td>
                      <td className="added-by-cell">
                        {student.addedBy?.name || '—'}<br />
                        <span style={{ fontSize: 11 }}>{student.addedBy?.empid}</span>
                      </td>
                      <td style={{ color: 'var(--text-muted)', fontSize: 12, whiteSpace: 'nowrap' }}>
                        {new Date(student.createdAt).toLocaleDateString('en-IN', {
                          day: '2-digit', month: 'short', year: 'numeric'
                        })}
                      </td>
                      <td>
                        <button
                          className="btn btn-danger"
                          onClick={() => setDeleteTarget(student)}
                        >
                          🗑 Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </main>

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <DeleteModal
          student={deleteTarget}
          onConfirm={handleDelete}
          onCancel={() => setDeleteTarget(null)}
        />
      )}
    </div>
  );
}
