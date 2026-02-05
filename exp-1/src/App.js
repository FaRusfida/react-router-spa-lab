import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Home from './Home';
import About from './About';
import Contact from './Contact';
import './App.css';   // we will create this next

function App() {
  return (
    <BrowserRouter>
      <div className="app-container">
        {/* Beautiful Navigation Bar */}
        <header className="navbar">
          <h2 className="logo">College Hub</h2>
          <nav>
            <ul>
              <li><Link to="/" className="nav-link">Home</Link></li>
              <li><Link to="/about" className="nav-link">About</Link></li>
              <li><Link to="/contact" className="nav-link">Contact</Link></li>
            </ul>
          </nav>
        </header>

        {/* Pages appear here */}
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            
            {/* Optional: 404 page */}
            <Route path="*" element={<h1>404 - Page Not Found 😔</h1>} />
          </Routes>
        </main>

        <footer className="footer">
          <p>© 2026 College Hub - Lab Experiment 1 (React Router)</p>
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;