import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { flowService } from '../services/flowService';
import { bodyPartService } from '../services/bodyPartService';
import Button from '../components/Button';
import Input from '../components/Input';
import Select from '../components/Select';
import './FlowList.css';

const FlowList = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [flows, setFlows] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, limit: 20, total: 0, pages: 1 });
  const [error, setError] = useState('');

  // Filters
  const [filters, setFilters] = useState({
    purpose: '',
    level: '',
    bodyPart: '',
    search: '',
  });

  // Master lists
  const [bodyParts, setBodyParts] = useState([]);

  useEffect(() => {
    loadBodyParts();
  }, []);

  useEffect(() => {
    loadFlows();
  }, [filters, pagination.page]);

  const loadBodyParts = async () => {
    try {
      const res = await bodyPartService.getBodyParts();
      if (res.success) {
        setBodyParts(res.data.bodyParts || []);
      }
    } catch (err) {
      console.error('Failed to load body parts:', err);
    }
  };

  const loadFlows = async () => {
    try {
      setLoading(true);
      setError('');

      const params = {
        page: pagination.page,
        limit: pagination.limit,
      };

      if (filters.purpose) params.purpose = filters.purpose;
      if (filters.level) params.level = filters.level;
      if (filters.bodyPart) params.bodyPart = filters.bodyPart;
      if (filters.search) params.search = filters.search;

      const res = await flowService.getFlows(params);

      if (res.success) {
        setFlows(res.data.flows || []);
        setPagination(res.data.pagination || pagination);
      } else {
        setError(res.message || 'Failed to load flows');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load flows');
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (field, value) => {
    setFilters((prev) => ({ ...prev, [field]: value }));
    setPagination((prev) => ({ ...prev, page: 1 })); // Reset to first page
  };

  const handleSearch = (e) => {
    e.preventDefault();
    loadFlows();
  };

  const handleClearFilters = () => {
    setFilters({
      purpose: '',
      level: '',
      bodyPart: '',
      search: '',
    });
    setPagination((prev) => ({ ...prev, page: 1 }));
  };

  const handlePageChange = (newPage) => {
    setPagination((prev) => ({ ...prev, page: newPage }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const purposeOptions = [
    { value: '', label: 'All Purposes' },
    { value: 'practice', label: 'Practice' },
    { value: 'heal', label: 'Heal' },
    { value: 'learn', label: 'Learn' },
  ];

  const levelOptions = [
    { value: '', label: 'All Levels' },
    { value: 'child', label: 'Child' },
    { value: 'beginner', label: 'Beginner' },
    { value: 'average', label: 'Average' },
    { value: 'intermediate', label: 'Intermediate' },
    { value: 'advanced', label: 'Advanced' },
    { value: 'old', label: 'Senior' },
  ];

  const bodyPartOptions = [
    { value: '', label: 'All Body Parts' },
    ...bodyParts.map((bp) => ({
      value: bp.name,
      label: bp.displayName || bp.name,
    })),
  ];

  const getPurposeBadge = (purpose) => {
    const badges = {
      practice: { label: 'Practice', color: 'blue' },
      heal: { label: 'Heal', color: 'green' },
      learn: { label: 'Learn', color: 'purple' },
    };
    return badges[purpose] || { label: purpose, color: 'gray' };
  };

  return (
    <div className="flow-list">
      <header className="flow-list-header hidden-sm">
        <div className="container">
          <div className="flow-list-nav">
            <Button variant="text" onClick={() => navigate('/dashboard')}>
              ← Back
            </Button>
            <h1>My Flows</h1>
            <Button variant="outline" size="sm" onClick={logout}>
              Logout
            </Button>
          </div>
        </div>
      </header>

      <main className="flow-list-main">
        <div className="container">
          {/* Filters */}
          <div className="flow-filters">
            <form onSubmit={handleSearch} className="filter-form">
              <Input
                placeholder="Search flows..."
                value={filters.search}
                onChange={(e) => handleFilterChange('search', e.target.value)}
                fullWidth
              />
              <Select
                value={filters.purpose}
                onChange={(e) => handleFilterChange('purpose', e.target.value)}
                options={purposeOptions}
                fullWidth
              />
              <Select
                value={filters.level}
                onChange={(e) => handleFilterChange('level', e.target.value)}
                options={levelOptions}
                fullWidth
              />
              <Select
                value={filters.bodyPart}
                onChange={(e) => handleFilterChange('bodyPart', e.target.value)}
                options={bodyPartOptions}
                fullWidth
              />
              <Button type="submit" variant="primary">
                Search
              </Button>
              {(filters.purpose || filters.level || filters.bodyPart || filters.search) && (
                <Button type="button" variant="outline" onClick={handleClearFilters}>
                  Clear
                </Button>
              )}
            </form>
          </div>

          {error && <div className="flow-list-error">{error}</div>}

          {/* Loading State */}
          {loading && (
            <div className="flow-list-loading">
              <div>Loading flows...</div>
            </div>
          )}

          {/* Flows Grid */}
          {!loading && flows.length === 0 && (
            <div className="flow-list-empty">
              <h3>No flows found</h3>
              <p>Try adjusting your filters or create a new flow</p>
              <Button onClick={() => navigate('/generate-flow')}>
                Generate Flow
              </Button>
            </div>
          )}

          {!loading && flows.length > 0 && (
            <>
              <div className="flow-list-grid">
                {flows.map((flow) => {
                  const purposeBadge = getPurposeBadge(flow.purpose);
                  const asanaCount = flow.asanas?.length || 0;
                  const timeRange = flow.estimatedTimeRange;

                  return (
                    <div
                      key={flow._id || flow.id}
                      className="flow-card"
                      onClick={() => navigate(`/flows/${flow._id || flow.id}`)}
                    >
                      <div className="flow-card-header">
                        <h3>{flow.name}</h3>
                        <span
                          className={`flow-badge flow-badge-${purposeBadge.color}`}
                        >
                          {purposeBadge.label}
                        </span>
                      </div>

                      {flow.description && (
                        <p className="flow-card-description">{flow.description}</p>
                      )}

                      <div className="flow-card-meta">
                        {timeRange && (
                          <span className="flow-meta-item">
                            ⏱️ {timeRange.min} - {timeRange.max} min
                          </span>
                        )}
                        {asanaCount > 0 && (
                          <span className="flow-meta-item">
                            🧘 {asanaCount} asanas
                          </span>
                        )}
                        {flow.levels && flow.levels.length > 0 && (
                          <span className="flow-meta-item">
                            📊 {flow.levels[0]}
                          </span>
                        )}
                      </div>

                      {flow.bodyParts && flow.bodyParts.length > 0 && (
                        <div className="flow-card-body-parts">
                          {flow.bodyParts.slice(0, 3).map((bp, idx) => (
                            <span key={idx} className="body-part-tag">
                              {bp}
                            </span>
                          ))}
                          {flow.bodyParts.length > 3 && (
                            <span className="body-part-tag">+{flow.bodyParts.length - 3}</span>
                          )}
                        </div>
                      )}

                      <div className="flow-card-footer">
                        <span className="flow-card-author">
                          {flow.madeBy === 'system' ? 'System' : flow.madeById?.name || 'You'}
                        </span>
                        {flow.isPublic && (
                          <span className="flow-card-public">🌐 Public</span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Pagination */}
              {pagination.pages > 1 && (
                <div className="flow-pagination">
                  <Button
                    variant="outline"
                    onClick={() => handlePageChange(pagination.page - 1)}
                    disabled={pagination.page === 1}
                  >
                    ← Previous
                  </Button>
                  <span className="pagination-info">
                    Page {pagination.page} of {pagination.pages} ({pagination.total} total)
                  </span>
                  <Button
                    variant="outline"
                    onClick={() => handlePageChange(pagination.page + 1)}
                    disabled={pagination.page >= pagination.pages}
                  >
                    Next →
                  </Button>
                </div>
              )}
            </>
          )}
        </div>
      </main>
    </div>
  );
};

export default FlowList;
