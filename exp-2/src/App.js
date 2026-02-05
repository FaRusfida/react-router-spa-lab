import { Routes, Route, Link } from 'react-router-dom';
import Home from './Home';
import Profile from './Profile';
import Dashboard from './Dashboard';
import './App.css';

function App() {
  return (
    <div className="container">
      <nav className="nav">
        <Link to="/" className="link">Home</Link>
        <Link to="/profile" className="link">Profile</Link>
        <Link to="/dashboard" className="link">Dashboard</Link>
      </nav>

      <div className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;