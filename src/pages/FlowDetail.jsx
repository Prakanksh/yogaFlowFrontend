import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { flowService } from '../services/flowService';
import Button from '../components/Button';
import './FlowDetail.css';

const FlowDetail = () => {
  const { id } = useParams();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [flow, setFlow] = useState(null);
  const [safety, setSafety] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    loadFlow();
  }, [id]);

  const loadFlow = async () => {
    try {
      setLoading(true);
      setError('');

      const res = await flowService.getFlowById(id);

      if (res.success) {
        setFlow(res.data.flow);
        setSafety(res.data.safety);
      } else {
        setError(res.message || 'Flow not found');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load flow');
    } finally {
      setLoading(false);
    }
  };

  const getPurposeBadge = (purpose) => {
    const badges = {
      practice: { label: 'Practice', color: 'blue' },
      heal: { label: 'Heal', color: 'green' },
      learn: { label: 'Learn', color: 'purple' },
    };
    return badges[purpose] || { label: purpose, color: 'gray' };
  };

  if (loading) {
    return (
      <div className="flow-detail">
        <header className="flow-detail-header hidden-sm">
          <div className="container">
            <div className="flow-detail-nav">
              <Button variant="text" onClick={() => navigate('/flows')}>
                ← Back
              </Button>
              <h1>Flow Details</h1>
              <Button variant="outline" size="sm" onClick={logout}>
                Logout
              </Button>
            </div>
          </div>
        </header>
        <div className="flow-detail-loading">
          <div>Loading flow...</div>
        </div>
      </div>
    );
  }

  if (error || !flow) {
    return (
      <div className="flow-detail">
        <header className="flow-detail-header hidden-sm">
          <div className="container">
            <div className="flow-detail-nav">
              <Button variant="text" onClick={() => navigate('/flows')}>
                ← Back
              </Button>
              <h1>Flow Details</h1>
              <Button variant="outline" size="sm" onClick={logout}>
                Logout
              </Button>
            </div>
          </div>
        </header>
        <div className="flow-detail-error">
          <div>{error || 'Flow not found'}</div>
          <Button onClick={() => navigate('/flows')}>Back to Flows</Button>
        </div>
      </div>
    );
  }

  const purposeBadge = getPurposeBadge(flow.purpose);
  const sortedAsanas = [...(flow.asanas || [])].sort((a, b) => (a.order || 0) - (b.order || 0));

  return (
    <div className="flow-detail">
      <header className="flow-detail-header">
        <div className="container">
          <div className="flow-detail-nav">
            <Button variant="text" onClick={() => navigate('/flows')}>
              ← Back
            </Button>
            <h1>Flow Details</h1>
            <Button variant="outline" size="sm" onClick={logout}>
              Logout
            </Button>
          </div>
        </div>
      </header>

      <main className="flow-detail-main">
        <div className="container">
          <div className="flow-detail-content">
            {/* Header Section */}
            <div className="flow-detail-header-section">
              <div className="flow-detail-title-row">
                <h2>{flow.name}</h2>
                <span className={`flow-badge flow-badge-${purposeBadge.color}`}>
                  {purposeBadge.label}
                </span>
              </div>

              {flow.description && (
                <p className="flow-detail-description">{flow.description}</p>
              )}

              {/* Meta Info */}
              <div className="flow-detail-meta">
                {flow.estimatedTimeRange && (
                  <div className="flow-meta-card">
                    <span className="flow-meta-icon">⏱️</span>
                    <div>
                      <div className="flow-meta-label">Duration</div>
                      <div className="flow-meta-value">
                        {flow.estimatedTimeRange.min} - {flow.estimatedTimeRange.max} minutes
                      </div>
                    </div>
                  </div>
                )}

                {flow.levels && flow.levels.length > 0 && (
                  <div className="flow-meta-card">
                    <span className="flow-meta-icon">📊</span>
                    <div>
                      <div className="flow-meta-label">Level</div>
                      <div className="flow-meta-value">{flow.levels.join(', ')}</div>
                    </div>
                  </div>
                )}

                {sortedAsanas.length > 0 && (
                  <div className="flow-meta-card">
                    <span className="flow-meta-icon">🧘</span>
                    <div>
                      <div className="flow-meta-label">Asanas</div>
                      <div className="flow-meta-value">{sortedAsanas.length} poses</div>
                    </div>
                  </div>
                )}

                <div className="flow-meta-card">
                  <span className="flow-meta-icon">👤</span>
                  <div>
                    <div className="flow-meta-label">Created by</div>
                    <div className="flow-meta-value">
                      {flow.madeBy === 'system' ? 'System' : flow.madeById?.name || 'Unknown'}
                    </div>
                  </div>
                </div>
              </div>

              {/* Body Parts */}
              {flow.bodyParts && flow.bodyParts.length > 0 && (
                <div className="flow-detail-body-parts">
                  <h4>Body Parts Targeted</h4>
                  <div className="body-parts-list">
                    {flow.bodyParts.map((bp, idx) => (
                      <span key={idx} className="body-part-tag-large">
                        {bp}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Safety Info */}
              {safety && (
                <div className={`flow-safety ${safety.safe ? 'safe' : 'unsafe'}`}>
                  <span className="safety-icon">{safety.safe ? '✅' : '⚠️'}</span>
                  <div>
                    <div className="safety-title">
                      {safety.safe ? 'Safe for You' : 'Safety Warning'}
                    </div>
                    <div className="safety-reason">{safety.reason}</div>
                  </div>
                </div>
              )}
            </div>

            {/* Asanas Section */}
            {sortedAsanas.length > 0 ? (
              <div className="flow-detail-asanas">
                <h3>Asanas Sequence</h3>
                <div className="asanas-list">
                  {sortedAsanas.map((item, index) => {
                    const asana = item.asana;
                    const asanaName = asana?.name || asana || 'Unknown Asana';
                    const asanaLevel = asana?.level || 'N/A';
                    const asanaBodyParts = asana?.bodyParts || [];

                    return (
                      <div key={index} className="asana-detail-item">
                        <div className="asana-detail-order">{item.order || index + 1}</div>
                        <div className="asana-detail-content">
                          <div className="asana-detail-header">
                            <h4>{asanaName}</h4>
                            <span className="asana-level-badge">{asanaLevel}</span>
                          </div>

                          {asanaBodyParts.length > 0 && (
                            <div className="asana-body-parts">
                              {asanaBodyParts.slice(0, 3).map((bp, idx) => (
                                <span key={idx} className="asana-body-part-tag">
                                  {bp}
                                </span>
                              ))}
                            </div>
                          )}

                          {item.duration && (
                            <div className="asana-duration">
                              <span>⏱️ Duration: {item.duration} seconds</span>
                            </div>
                          )}

                          {item.notes && (
                            <div className="asana-notes">
                              <strong>Notes:</strong> {item.notes}
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="flow-detail-empty-asanas">
                <p>This flow contains no asanas. It may be a rest or pranayama recommendation.</p>
              </div>
            )}

            {/* Actions */}
            <div className="flow-detail-actions">
              <Button variant="outline" onClick={() => navigate('/flows')}>
                Back to Flows
              </Button>
              <Button onClick={() => navigate('/generate-flow')}>
                Generate New Flow
              </Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default FlowDetail;
