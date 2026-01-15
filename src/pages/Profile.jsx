import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { profileService } from '../services/profileService';
import { diseaseService } from '../services/diseaseService';
import { bodyPartService } from '../services/bodyPartService';
import Button from '../components/Button';
import Input from '../components/Input';
import Select from '../components/Select';
import MultiSelect from '../components/MultiSelect';
import './Profile.css';

const Profile = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Form data
  const [formData, setFormData] = useState({
    name: '',
    level: 'beginner',
    diseases: [],
    bodyPartsAffected: [],
    injuries: [],
    preferences: {
      intensity: 'moderate',
      timeRange: { min: 15, max: 30 },
    },
  });

  // Master lists
  const [diseases, setDiseases] = useState([]);
  const [bodyParts, setBodyParts] = useState([]);

  // Injury form
  const [newInjury, setNewInjury] = useState({
    bodyPart: '',
    level: 5,
    description: '',
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      
      // Load profile
      const profileRes = await profileService.getProfile();
      if (profileRes.success && profileRes.data.user.profile) {
        const profile = profileRes.data.user.profile;
        setFormData({
          name: profile.name || '',
          level: profile.level || 'beginner',
          diseases: profile.diseases || [],
          bodyPartsAffected: profile.bodyPartsAffected || [],
          injuries: profile.injuries || [],
          preferences: profile.preferences || {
            intensity: 'moderate',
            timeRange: { min: 15, max: 30 },
          },
        });
      }

      // Load master lists
      const [diseasesRes, bodyPartsRes] = await Promise.all([
        diseaseService.getDiseases(),
        bodyPartService.getBodyParts(),
      ]);

      if (diseasesRes.success) {
        setDiseases(diseasesRes.data.diseases || []);
      }
      if (bodyPartsRes.success) {
        setBodyParts(bodyPartsRes.data.bodyParts || []);
      }
    } catch (err) {
      setError('Failed to load profile data');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
    setError('');
    setSuccess('');
  };

  const handlePreferenceChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      preferences: {
        ...prev.preferences,
        [field]: value,
      },
    }));
  };

  const handleAddDisease = async (name) => {
    try {
      const res = await diseaseService.addDisease(name);
      if (res.success) {
        setDiseases((prev) => [...prev, res.data.disease]);
        setFormData((prev) => ({
          ...prev,
          diseases: [...prev.diseases, res.data.disease.name],
        }));
      }
    } catch (err) {
      setError('Failed to add disease');
    }
  };

  const handleAddBodyPart = async (name) => {
    try {
      const res = await bodyPartService.addBodyPart(name);
      if (res.success) {
        setBodyParts((prev) => [...prev, res.data.bodyPart]);
        setFormData((prev) => ({
          ...prev,
          bodyPartsAffected: [...prev.bodyPartsAffected, res.data.bodyPart.name],
        }));
      }
    } catch (err) {
      setError('Failed to add body part');
    }
  };

  const handleAddInjury = () => {
    if (!newInjury.bodyPart || !newInjury.description) {
      setError('Please fill in all injury fields');
      return;
    }

    setFormData((prev) => ({
      ...prev,
      injuries: [...prev.injuries, { ...newInjury }],
    }));

    setNewInjury({
      bodyPart: '',
      level: 5,
      description: '',
    });
  };

  const handleRemoveInjury = (index) => {
    setFormData((prev) => ({
      ...prev,
      injuries: prev.injuries.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setSaving(true);

    try {
      const res = await profileService.updateProfile(formData);
      if (res.success) {
        setSuccess('Profile updated successfully!');
        setTimeout(() => {
          navigate('/dashboard');
        }, 1500);
      } else {
        setError(res.message || 'Failed to update profile');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="profile-loading">
        <div>Loading profile...</div>
      </div>
    );
  }

  const levelOptions = [
    { value: 'child', label: 'Child' },
    { value: 'beginner', label: 'Beginner' },
    { value: 'average', label: 'Average' },
    { value: 'intermediate', label: 'Intermediate' },
    { value: 'advanced', label: 'Advanced' },
    { value: 'old', label: 'Senior' },
  ];

  const intensityOptions = [
    { value: 'light', label: 'Light' },
    { value: 'moderate', label: 'Moderate' },
    { value: 'intense', label: 'Intense' },
  ];

  return (
    <div className="profile">
      <header className="profile-header hidden-sm">
        <div className="container">
          <div className="profile-nav">
            <Button variant="text" onClick={() => navigate('/dashboard')}>
              ← Back
            </Button>
            <h1>My Profile</h1>
            <Button variant="outline" size="sm" onClick={logout}>
              Logout
            </Button>
          </div>
        </div>
      </header>

      <main className="profile-main">
        <div className="container">
          <form onSubmit={handleSubmit} className="profile-form">
            {error && <div className="profile-error">{error}</div>}
            {success && <div className="profile-success">{success}</div>}

            {/* Basic Info */}
            <section className="profile-section">
              <h2>Basic Information</h2>
              <Input
                label="Name"
                value={formData.name}
                onChange={(e) => handleChange('name', e.target.value)}
                placeholder="Enter your name"
                fullWidth
              />
              <Select
                label="Level"
                value={formData.level}
                onChange={(e) => handleChange('level', e.target.value)}
                options={levelOptions}
                required
                fullWidth
              />
            </section>

            {/* Health Conditions */}
            <section className="profile-section">
              <h2>Health Conditions</h2>
              <MultiSelect
                label="Diseases"
                selected={formData.diseases}
                onChange={(value) => handleChange('diseases', value)}
                options={diseases}
                placeholder="Select or add diseases"
                onAddNew={handleAddDisease}
                fullWidth
              />
              <MultiSelect
                label="Affected Body Parts"
                selected={formData.bodyPartsAffected}
                onChange={(value) => handleChange('bodyPartsAffected', value)}
                options={bodyParts}
                placeholder="Select or add body parts"
                onAddNew={handleAddBodyPart}
                fullWidth
              />
            </section>

            {/* Injuries */}
            <section className="profile-section">
              <h2>Injuries</h2>
              <div className="injury-form">
                <Select
                  label="Body Part"
                  value={newInjury.bodyPart}
                  onChange={(e) => setNewInjury({ ...newInjury, bodyPart: e.target.value })}
                  options={bodyParts}
                  placeholder="Select body part"
                  fullWidth
                />
                <div className="injury-level-group">
                  <label className="input-label">
                    Severity Level: {newInjury.level}/10
                  </label>
                  <input
                    type="range"
                    min="1"
                    max="10"
                    value={newInjury.level}
                    onChange={(e) => setNewInjury({ ...newInjury, level: parseInt(e.target.value) })}
                    className="injury-slider"
                  />
                </div>
                <Input
                  label="Description"
                  value={newInjury.description}
                  onChange={(e) => setNewInjury({ ...newInjury, description: e.target.value })}
                  placeholder="Describe the injury"
                  fullWidth
                />
                <Button type="button" variant="outline" onClick={handleAddInjury}>
                  Add Injury
                </Button>
              </div>

              {/* Injury List */}
              {formData.injuries.length > 0 && (
                <div className="injury-list">
                  {formData.injuries.map((injury, index) => (
                    <div key={index} className="injury-item">
                      <div className="injury-info">
                        <strong>{injury.bodyPart}</strong>
                        <span>Level: {injury.level}/10</span>
                        <p>{injury.description}</p>
                      </div>
                      <Button
                        type="button"
                        variant="text"
                        size="sm"
                        onClick={() => handleRemoveInjury(index)}
                      >
                        Remove
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* Preferences */}
            <section className="profile-section">
              <h2>Preferences</h2>
              <Select
                label="Intensity"
                value={formData.preferences.intensity}
                onChange={(e) => handlePreferenceChange('intensity', e.target.value)}
                options={intensityOptions}
                fullWidth
              />
              <div className="time-range-group">
                <label className="input-label">Time Range (minutes)</label>
                <div className="time-range-inputs">
                  <Input
                    type="number"
                    placeholder="Min"
                    value={formData.preferences.timeRange.min}
                    onChange={(e) =>
                      handlePreferenceChange('timeRange', {
                        ...formData.preferences.timeRange,
                        min: parseInt(e.target.value) || 0,
                      })
                    }
                  />
                  <span>to</span>
                  <Input
                    type="number"
                    placeholder="Max"
                    value={formData.preferences.timeRange.max}
                    onChange={(e) =>
                      handlePreferenceChange('timeRange', {
                        ...formData.preferences.timeRange,
                        max: parseInt(e.target.value) || 0,
                      })
                    }
                  />
                </div>
              </div>
            </section>

            {/* Submit */}
            <div className="profile-actions">
              <Button type="submit" fullWidth loading={saving}>
                Save Profile
              </Button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
};

export default Profile;
