import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import Button from '../components/Button';
import Input from '../components/Input';
import './Auth.css';

const Register = () => {
  const [formData, setFormData] = useState({
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    role: 'user',
    usePhone: false,
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Validation
    if (!formData.usePhone && !formData.email) {
      setError('Please enter your email');
      setLoading(false);
      return;
    }

    if (formData.usePhone && !formData.phone) {
      setError('Please enter your phone number');
      setLoading(false);
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      setLoading(false);
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      setLoading(false);
      return;
    }

    try {
      const registerData = {
        password: formData.password,
        role: formData.role,
      };

      if (formData.usePhone) {
        registerData.phone = formData.phone;
      } else {
        registerData.email = formData.email;
      }

      const result = await register(registerData);

      if (result.success) {
        navigate('/dashboard');
      } else {
        setError(result.message || 'Registration failed');
      }
    } catch (err) {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h1>Create Account</h1>
          <p>Join us to start your yoga journey</p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          {error && <div className="auth-error">{error}</div>}

          <div className="auth-toggle">
            <button
              type="button"
              className={`auth-toggle-btn ${!formData.usePhone ? 'active' : ''}`}
              onClick={() => setFormData({ ...formData, usePhone: false })}
            >
              Email
            </button>
            <button
              type="button"
              className={`auth-toggle-btn ${formData.usePhone ? 'active' : ''}`}
              onClick={() => setFormData({ ...formData, usePhone: true })}
            >
              Phone
            </button>
          </div>

          {formData.usePhone ? (
            <Input
              label="Phone Number"
              name="phone"
              type="tel"
              placeholder="Enter your phone number"
              value={formData.phone}
              onChange={handleChange}
              required
              fullWidth
            />
          ) : (
            <Input
              label="Email"
              name="email"
              type="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
              fullWidth
            />
          )}

          <div className="form-group">
            <label className="input-label">
              I am a:
              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
                className="input"
                style={{ marginTop: 'var(--spacing-xs)' }}
              >
                <option value="user">Student/Practitioner</option>
                <option value="teacher">Teacher/Instructor</option>
              </select>
            </label>
          </div>

          <Input
            label="Password"
            name="password"
            type="password"
            placeholder="Create a password (min. 6 characters)"
            value={formData.password}
            onChange={handleChange}
            required
            fullWidth
          />

          <Input
            label="Confirm Password"
            name="confirmPassword"
            type="password"
            placeholder="Confirm your password"
            value={formData.confirmPassword}
            onChange={handleChange}
            required
            fullWidth
          />

          <Button type="submit" fullWidth loading={loading}>
            Create Account
          </Button>
        </form>

        <div className="auth-footer">
          <p>
            Already have an account? <Link to="/login">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
