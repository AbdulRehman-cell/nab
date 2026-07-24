import React from 'react';
import { Routes, Route, NavLink } from 'react-router-dom';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Programs from './pages/Programs.jsx';
import CampusLife from './pages/CampusLife.jsx';
import Admissions from './pages/Admissions.jsx';
import Admin from './pages/Admin.jsx';

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/programs', label: 'Programs' },
  { to: '/campus-life', label: 'Campus Life' },
  { to: '/admissions', label: 'Admissions' },
];

function App() {
  return (
    <>
      <header className="sticky-nav" style={{ background: 'var(--bg)', backdropFilter: 'blur(12px)' }}>
        <div className="container nav-container">
          <span className="brand" style={{ fontFamily: '"Archivo Black", sans-serif', fontWeight: 700, fontSize: '2rem', letterSpacing: '0.01em' }}>
            nab
          </span>
          <nav>
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => isActive ? 'active' : undefined}
                end={item.to === '/'}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/programs" element={<Programs />} />
          <Route path="/campus-life" element={<CampusLife />} />
          <Route path="/admissions" element={<Admissions />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </main>
      <footer className="footer">
        <div className="container">
          <div className="footer-links">
            <a href="/" className="footer-link">Home</a>
            <a href="/about" className="footer-link">About</a>
            <a href="/programs" className="footer-link">Programs</a>
            <a href="/campus-life" className="footer-link">Campus Life</a>
            <a href="/admissions" className="footer-link">Admissions</a>
          </div>
          <div className="footer-meta" style={{ color: 'var(--muted)', marginTop: '24px', fontSize: '1rem' }}>
            © {new Date().getFullYear()} GIKI. Designed for a progressive academic future.
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;