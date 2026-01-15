import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import Button from '../components/Button';
import './Dashboard.css';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="dashboard">
      <header className="dashboard-header hidden-sm">
        <div className="container">
          <div className="dashboard-nav">
            <h1>Yoga Flow</h1>
            <Button variant="outline" size="sm" onClick={logout}>
              Logout
            </Button>
          </div>
        </div>
      </header>

      <main className="dashboard-main">
        <div className="container">
          <div className="dashboard-welcome">
            <h2>Welcome back{user?.profile?.name ? `, ${user.profile.name}` : ''}!</h2>
            <p>Your personalized yoga practice awaits</p>
          </div>

          <div className="dashboard-grid">
            <div className="dashboard-card">
              <h3>Generate Flow</h3>
              <p>Create a personalized yoga flow based on your needs</p>
              <Button fullWidth className="mt-md" onClick={() => navigate('/generate-flow')}>
                Start Practice
              </Button>
            </div>

            <div className="dashboard-card">
              <h3>My Profile</h3>
              <p>Update your preferences, level, and health conditions</p>
              <Button variant="outline" fullWidth className="mt-md" onClick={() => navigate('/profile')}>
                Edit Profile
              </Button>
            </div>

            <div className="dashboard-card">
              <h3>My Flows</h3>
              <p>View and manage your saved yoga flows</p>
              <Button variant="outline" fullWidth className="mt-md" onClick={() => navigate('/flows')}>
                View Flows
              </Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
