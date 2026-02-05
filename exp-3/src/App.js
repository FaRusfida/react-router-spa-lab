import { Routes, Route, NavLink } from 'react-router-dom';
import Home from './Home';
import Profile from './profile';
import Dashboard from './Dashboard';
import './App.css';

function App() {
  return (
    <div className="app-container">
      {/* Header with buttons */}
      <header className="header">
        <h1 className="header-title">Fathimathu Rusfida's Portfolio</h1>
        <nav>
          <NavLink to="/" end className="nav-button">Home</NavLink>
          <NavLink to="/profile" className="nav-button">Profile</NavLink>
          <NavLink to="/dashboard" className="nav-button">Dashboard</NavLink>
        </nav>
      </header>

      {/* Page content changes here based on route */}
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;