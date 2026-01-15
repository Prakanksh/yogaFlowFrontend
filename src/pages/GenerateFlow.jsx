import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { flowService } from '../services/flowService';
import { bodyPartService } from '../services/bodyPartService';
import { diseaseService } from '../services/diseaseService';
import Button from '../components/Button';
import Input from '../components/Input';
import Select from '../components/Select';
import './GenerateFlow.css';

const GenerateFlow = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('practice'); // 'practice' or 'heal'
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [generatedFlow, setGeneratedFlow] = useState(null);
  const [saving, setSaving] = useState(false);

  // Master lists
  const [bodyParts, setBodyParts] = useState([]);
  const [diseases, setDiseases] = useState([]);

  // Practice Flow Form
  const [practiceForm, setPracticeForm] = useState({
    type: 'full_body',
    level: 'beginner',
    bodyPart: '',
    timeRange: { min: '', max: '' },
  });

  // Heal Flow Form
  const [healForm, setHealForm] = useState({
    bodyPart: '',
    disease: '',
    healingStage: 'beginning',
    injury: '',
    injuryLevel: 5,
  });

  useEffect(() => {
    loadMasterLists();
  }, []);

  const loadMasterLists = async () => {
    try {
      const [bodyPartsRes, diseasesRes] = await Promise.all([
        bodyPartService.getBodyParts(),
        diseaseService.getDiseases(),
      ]);

      if (bodyPartsRes.success) {
        setBodyParts(bodyPartsRes.data.bodyParts || []);
      }
      if (diseasesRes.success) {
        setDiseases(diseasesRes.data.diseases || []);
      }
    } catch (err) {
      console.error('Failed to load master lists:', err);
    }
  };

  const handlePracticeChange = (field, value) => {
    if (field === 'timeRange') {
      setPracticeForm((prev) => ({
        ...prev,
        timeRange: { ...prev.timeRange, ...value },
      }));
    } else {
      setPracticeForm((prev) => ({ ...prev, [field]: value }));
    }
    setError('');
    setGeneratedFlow(null);
  };

  const handleHealChange = (field, value) => {
    setHealForm((prev) => ({ ...prev, [field]: value }));
    setError('');
    setGeneratedFlow(null);
  };

  const handleGeneratePractice = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    setGeneratedFlow(null);

    try {
      // Validation
      if (practiceForm.type === 'targeted' && !practiceForm.bodyPart) {
        setError('Body part is required for targeted flow');
        setLoading(false);
        return;
      }

      const requestData = {
        type: practiceForm.type,
        level: practiceForm.level,
      };

      if (practiceForm.type === 'targeted') {
        requestData.bodyPart = practiceForm.bodyPart;
      }

      if (practiceForm.timeRange.min || practiceForm.timeRange.max) {
        requestData.timeRange = {
          min: parseInt(practiceForm.timeRange.min) || undefined,
          max: parseInt(practiceForm.timeRange.max) || undefined,
        };
        if (!requestData.timeRange.min && !requestData.timeRange.max) {
          delete requestData.timeRange;
        }
      }

      const res = await flowService.generatePractice(requestData);

      if (res.success) {
        setGeneratedFlow(res.data.flow);
        // Scroll to flow display
        setTimeout(() => {
          document.getElementById('generated-flow')?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      } else {
        setError(res.message || 'Failed to generate flow');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to generate flow');
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateHeal = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    setGeneratedFlow(null);

    try {
      // Validation
      if (!healForm.bodyPart && !healForm.disease) {
        setError('Please provide either a body part or disease');
        setLoading(false);
        return;
      }

      const requestData = {
        healingStage: healForm.healingStage,
      };

      if (healForm.bodyPart) {
        requestData.bodyPart = healForm.bodyPart;
      }

      if (healForm.disease) {
        requestData.disease = healForm.disease;
      }

      if (healForm.injury) {
        requestData.injury = healForm.injury;
      }

      if (healForm.injuryLevel !== null) {
        requestData.injuryLevel = parseInt(healForm.injuryLevel);
      }

      const res = await flowService.generateHeal(requestData);

      if (res.success) {
        setGeneratedFlow(res.data.flow);
        if (res.warning) {
          setError(res.warning);
        }
        // Scroll to flow display
        setTimeout(() => {
          document.getElementById('generated-flow')?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      } else {
        setError(res.message || 'Failed to generate flow');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to generate flow');
    } finally {
      setLoading(false);
    }
  };

  const handleSaveFlow = async () => {
    if (!generatedFlow || !generatedFlow.asanas || generatedFlow.asanas.length === 0) {
      setError('No flow to save');
      return;
    }

    setSaving(true);
    setError('');

    try {
      const flowName = prompt('Enter a name for this flow:');
      if (!flowName) {
        setSaving(false);
        return;
      }

      const saveData = {
        name: flowName,
        purpose: generatedFlow.purpose || activeTab === 'practice' ? 'practice' : 'heal',
        asanas: generatedFlow.asanas.map((item, index) => ({
          asana: typeof item.asana === 'string' ? item.asana : item.asana._id || item.asana.id,
          order: item.order || index + 1,
          duration: item.duration || 60,
          notes: item.notes || '',
        })),
        levels: generatedFlow.levels || [],
        bodyParts: generatedFlow.bodyParts || [],
        estimatedTimeRange: generatedFlow.estimatedTimeRange || { min: 15, max: 30 },
        description: generatedFlow.description || '',
        isPublic: false,
      };

      const res = await flowService.saveFlow(saveData);

      if (res.success) {
        alert('Flow saved successfully!');
        navigate('/dashboard');
      } else {
        setError(res.message || 'Failed to save flow');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save flow');
    } finally {
      setSaving(false);
    }
  };

  const typeOptions = [
    { value: 'preparatory', label: 'Preparatory (Warm-up)' },
    { value: 'full_body', label: 'Full Body' },
    { value: 'targeted', label: 'Targeted (Specific Body Part)' },
  ];

  const levelOptions = [
    { value: 'child', label: 'Child' },
    { value: 'beginner', label: 'Beginner' },
    { value: 'average', label: 'Average' },
    { value: 'intermediate', label: 'Intermediate' },
    { value: 'advanced', label: 'Advanced' },
    { value: 'old', label: 'Senior' },
  ];

  const healingStageOptions = [
    { value: 'beginning', label: 'Beginning' },
    { value: 'middle', label: 'Middle' },
    { value: 'advanced', label: 'Advanced' },
  ];

  return (
    <div className="generate-flow">
      <header className="generate-flow-header hidden-sm">
        <div className="container">
          <div className="generate-flow-nav">
            <Button variant="text" onClick={() => navigate('/dashboard')}>
              ← Back
            </Button>
            <h1>Generate Flow</h1>
            <Button variant="outline" size="sm" onClick={logout}>
              Logout
            </Button>
          </div>
        </div>
      </header>

      <main className="generate-flow-main">
        <div className="container">
          {/* Tabs */}
          <div className="flow-tabs">
            <button
              type="button"
              className={`flow-tab ${activeTab === 'practice' ? 'active' : ''}`}
              onClick={() => {
                setActiveTab('practice');
                setGeneratedFlow(null);
                setError('');
              }}
            >
              Practice Flow
            </button>
            <button
              type="button"
              className={`flow-tab ${activeTab === 'heal' ? 'active' : ''}`}
              onClick={() => {
                setActiveTab('heal');
                setGeneratedFlow(null);
                setError('');
              }}
            >
              Heal Flow
            </button>
          </div>

          {error && <div className="generate-flow-error">{error}</div>}

          {/* Practice Flow Form */}
          {activeTab === 'practice' && (
            <form onSubmit={handleGeneratePractice} className="flow-form">
              <Select
                label="Flow Type"
                value={practiceForm.type}
                onChange={(e) => handlePracticeChange('type', e.target.value)}
                options={typeOptions}
                required
                fullWidth
              />

              <Select
                label="Level"
                value={practiceForm.level}
                onChange={(e) => handlePracticeChange('level', e.target.value)}
                options={levelOptions}
                required
                fullWidth
              />

              {practiceForm.type === 'targeted' && (
                <Select
                  label="Target Body Part"
                  value={practiceForm.bodyPart}
                  onChange={(e) => handlePracticeChange('bodyPart', e.target.value)}
                  options={bodyParts}
                  placeholder="Select body part"
                  required
                  fullWidth
                />
              )}

              <div className="time-range-group">
                <label className="input-label">Time Range (minutes) - Optional</label>
                <div className="time-range-inputs">
                  <Input
                    type="number"
                    placeholder="Min"
                    value={practiceForm.timeRange.min}
                    onChange={(e) =>
                      handlePracticeChange('timeRange', { min: e.target.value })
                    }
                  />
                  <span>to</span>
                  <Input
                    type="number"
                    placeholder="Max"
                    value={practiceForm.timeRange.max}
                    onChange={(e) =>
                      handlePracticeChange('timeRange', { max: e.target.value })
                    }
                  />
                </div>
              </div>

              <Button type="submit" fullWidth loading={loading}>
                Generate Practice Flow
              </Button>
            </form>
          )}

          {/* Heal Flow Form */}
          {activeTab === 'heal' && (
            <form onSubmit={handleGenerateHeal} className="flow-form">
              <div className="heal-form-note">
                <p>💡 Select at least one: Body Part OR Disease</p>
              </div>

              <Select
                label="Body Part (Optional)"
                value={healForm.bodyPart}
                onChange={(e) => handleHealChange('bodyPart', e.target.value)}
                options={bodyParts}
                placeholder="Select body part"
                fullWidth
              />

              <Select
                label="Disease (Optional)"
                value={healForm.disease}
                onChange={(e) => handleHealChange('disease', e.target.value)}
                options={diseases}
                placeholder="Select disease"
                fullWidth
              />

              <Select
                label="Healing Stage"
                value={healForm.healingStage}
                onChange={(e) => handleHealChange('healingStage', e.target.value)}
                options={healingStageOptions}
                required
                fullWidth
              />

              <Input
                label="Injury Description (Optional)"
                value={healForm.injury}
                onChange={(e) => handleHealChange('injury', e.target.value)}
                placeholder="Describe your injury"
                fullWidth
              />

              {healForm.injury && (
                <div className="injury-level-group">
                  <label className="input-label">
                    Injury Severity Level: {healForm.injuryLevel}/10
                  </label>
                  <input
                    type="range"
                    min="1"
                    max="10"
                    value={healForm.injuryLevel}
                    onChange={(e) => handleHealChange('injuryLevel', parseInt(e.target.value))}
                    className="injury-slider"
                  />
                  <p className="injury-note">
                    ⚠️ Level 5+ may recommend rest and pranayama only
                  </p>
                </div>
              )}

              <Button type="submit" fullWidth loading={loading}>
                Generate Heal Flow
              </Button>
            </form>
          )}

          {/* Generated Flow Display */}
          {generatedFlow && (
            <div id="generated-flow" className="generated-flow-display">
              <div className="flow-header-section">
                <h2>{generatedFlow.name || 'Generated Flow'}</h2>
                {generatedFlow.description && (
                  <p className="flow-description">{generatedFlow.description}</p>
                )}
                <div className="flow-meta">
                  {generatedFlow.estimatedTimeRange && (
                    <span className="flow-meta-item">
                      ⏱️ {generatedFlow.estimatedTimeRange.min} -{' '}
                      {generatedFlow.estimatedTimeRange.max} minutes
                    </span>
                  )}
                  {generatedFlow.levels && generatedFlow.levels.length > 0 && (
                    <span className="flow-meta-item">
                      📊 Level: {generatedFlow.levels.join(', ')}
                    </span>
                  )}
                  {generatedFlow.bodyParts && generatedFlow.bodyParts.length > 0 && (
                    <span className="flow-meta-item">
                      🧘 Body Parts: {generatedFlow.bodyParts.join(', ')}
                    </span>
                  )}
                </div>
              </div>

              {generatedFlow.note && (
                <div className="flow-note">{generatedFlow.note}</div>
              )}

              {generatedFlow.asanas && generatedFlow.asanas.length > 0 ? (
                <>
                  <h3 className="flow-asanas-title">Asanas ({generatedFlow.asanas.length})</h3>
                  <div className="flow-asanas-list">
                    {generatedFlow.asanas.map((item, index) => {
                      const asana = item.asana?.name || item.asana || 'Unknown Asana';
                      return (
                        <div key={index} className="flow-asana-item">
                          <div className="asana-order">{item.order || index + 1}</div>
                          <div className="asana-content">
                            <h4>{asana}</h4>
                            {item.duration && (
                              <span className="asana-duration">
                                ⏱️ {item.duration} seconds
                              </span>
                            )}
                            {item.notes && (
                              <p className="asana-notes">{item.notes}</p>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="flow-actions">
                    <Button fullWidth onClick={handleSaveFlow} loading={saving}>
                      Save Flow
                    </Button>
                  </div>
                </>
              ) : (
                <div className="flow-empty">
                  <p>No asanas in this flow. This may be a rest recommendation.</p>
                </div>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default GenerateFlow;
