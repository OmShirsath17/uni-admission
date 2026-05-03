import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error('Please fill in all fields');
      return;
    }
    setLoading(true);
    try {
      await login(email, password);
      toast.success('Welcome back!');
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed. Check credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      {/* Left Panel */}
      <div className="login-left">
        <div className="uni-logo">
          <div className="logo-icon">🎓</div>
          <span className="logo-text">UniAdmit Portal</span>
        </div>
        <div className="login-hero">
          <h1>
            Shaping the <br />
            <span>Future of</span><br />
            Education
          </h1>
          <p>
            Streamlined university admission management for faculty and administrative staff.
            Manage students, track enrollments, and more.
          </p>
          <div className="login-stats">
            <div className="stat-item">
              <div className="stat-number">5+</div>
              <div className="stat-label">Students Enrolled</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">3</div>
              <div className="stat-label">Staff Members</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">7</div>
              <div className="stat-label">Streams</div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel */}
      <div className="login-right">
        <div className="login-form-container">
          <div className="form-header">
            <h2>Staff Sign In</h2>
            <p>Enter your university credentials to continue</p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                id="email"
                type="email"
                placeholder="yourname@university.edu"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading}
              style={{ marginTop: '8px' }}
            >
              {loading ? (
                <>
                  <span className="loader-ring" style={{ width: 16, height: 16, borderWidth: 2 }}></span>
                  Signing in...
                </>
              ) : (
                'Sign In to Portal'
              )}
            </button>
          </form>

          <div style={{
            marginTop: 24,
            padding: '16px',
            background: 'rgba(99,179,237,0.06)',
            borderRadius: 10,
            border: '1px solid var(--border)'
          }}>
            <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 8, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              Demo Credentials
            </p>
            <div style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.8 }}>
              <div>📧 rajesh.sharma@university.edu</div>
              <div>📧 anita.desai@university.edu</div>
              <div>📧 vikram.patel@university.edu</div>
              <div style={{ marginTop: 4, color: 'var(--text-muted)' }}>🔑 password123 (all accounts)</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
