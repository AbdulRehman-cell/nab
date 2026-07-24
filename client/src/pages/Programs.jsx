import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

// Categorical accent colors for cards, cycle through blue/yellow/green
const accentColors = [
  'var(--primary)',
  'var(--secondary)',
  'var(--accent)'
];

// Academic icons (Bauhaus, stylized, SVGs for Equity/Engineering/CompSci/Business/Science) — geometric for motif
const programIcons = [
  // Engineering
  <svg className="feature-icon" width="48" height="48" fill="none" viewBox="0 0 48 48" aria-hidden="true">
    <rect x="8" y="8" width="32" height="32" rx="7" fill="var(--primary)" />
    <rect x="16" y="16" width="16" height="16" rx="3" fill="#fff"/>
    <rect x="23" y="23" width="2" height="2" fill="var(--accent)" />
  </svg>,
  // Business/Economics
  <svg className="feature-icon" width="48" height="48" fill="none" viewBox="0 0 48 48" aria-hidden="true">
    <rect x="6" y="14" width="36" height="20" rx="6" fill="var(--secondary)" />
    <rect x="22" y="24" width="4" height="6" fill="#fff"/>
    <circle cx="24" cy="24" r="3" fill="var(--primary)" />
  </svg>,
  // Computer Science
  <svg className="feature-icon" width="48" height="48" fill="none" viewBox="0 0 48 48" aria-hidden="true">
    <rect x="12" y="12" width="24" height="24" rx="5" fill="var(--accent)" />
    <rect x="19" y="19" width="10" height="10" rx="2" fill="#fff"/>
    <circle cx="24" cy="24" r="2" fill="var(--primary)" />
  </svg>,
  // Science
  <svg className="feature-icon" width="48" height="48" fill="none" viewBox="0 0 48 48" aria-hidden="true">
    <ellipse cx="24" cy="34" rx="10" ry="4" fill="var(--accent)" />
    <rect x="20" y="14" width="8" height="18" rx="4" fill="#fff"/>
    <rect x="23" y="13" width="2" height="2" fill="var(--secondary)" />
  </svg>,
  // Architecture
  <svg className="feature-icon" width="48" height="48" fill="none" viewBox="0 0 48 48" aria-hidden="true">
    <polygon points="24,6 42,36 6,36" fill="var(--primary)" />
    <rect x="19" y="28" width="10" height="6" rx="2" fill="#fff"/>
    <rect x="23" y="18" width="2" height="6" fill="var(--secondary)" />
  </svg>,
];

function Programs() {
  const [programs, setPrograms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    axios.get('/api/programs')
      .then((res) => {
        if (mounted) {
          setPrograms(Array.isArray(res.data) ? res.data : []);
          setError('');
        }
      })
      .catch(() => {
        if (mounted) setError('Unable to load programs at the moment.');
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => { mounted = false; };
  }, []);

  // Pick icons for programs by index
  const getProgramIcon = (idx) => programIcons[idx % programIcons.length];
  const getAccentColor = (idx) => accentColors[idx % accentColors.length];

  return (
    <>
      {/* Compact hero */}
      <section className="hero programs-hero">
        <img
          className="hero-bg"
          src="https://live.staticflickr.com/7422/12369089904_166e8573d5_b.jpg"
          alt="Modern GIKI campus aerial"
          width={1600}
          height={900}
        />
        <div className="container">
          <span className="eyebrow" style={{ color: 'var(--primary)' }}>
            Explore Academic Excellence
          </span>
          <h1>
            Discover <span className="gradient-text" style={{ background: 'linear-gradient(90deg,var(--secondary),var(--accent))' }}>Programs</span> at GIKI
          </h1>
          <p className="hero-subtitle">
            Find your path: From engineering to entrepreneurship, GIKI's departments propel global change.
          </p>
        </div>
      </section>

      {/* Section: Programs Grid */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div className="vertical-bar" style={{ background: 'var(--primary)', width: '8px', height: '48px', marginRight: '24px', borderRadius: '6px' }}></div>
            <h2>
              Academic Departments
            </h2>
          </div>
          <p style={{ color: 'var(--muted)', fontSize: '1.15rem', marginTop: '8px', marginBottom: '32px', maxWidth: '650px' }}>
            GIKI offers a diverse set of programs grounded in innovation, research, and collaboration. Explore our departments and shape your academic journey.
          </p>
          {loading ? (
            <div className="programs-loading" style={{ marginTop: '40px', textAlign: 'center' }}>
              <div className="spinner" aria-label="Loading programs"></div>
              <span style={{ color: 'var(--muted)', marginTop: '20px', display: 'block' }}>Loading programs…</span>
            </div>
          ) : error ? (
            <div className="error" style={{ color: 'var(--primary)', fontWeight: 500, marginTop: '40px' }}>{error}</div>
          ) : programs.length === 0 ? (
            <div className="empty" style={{ color: 'var(--muted)', marginTop: '40px' }}>No programs found. Please visit later.</div>
          ) : (
            <div className="grid-3" style={{ marginTop: '32px', gap: '32px' }} aria-label="Programs listing">
              {programs.map((program, idx) => (
                <div
                  className="card program-card"
                  key={program._id ?? idx}
                  style={{
                    borderLeft: `6px solid ${getAccentColor(idx)}`,
                    borderRadius: '20px 0 10px 10px',
                    boxShadow: '0 4px 20px 0 rgba(22,40,82,0.11)',
                    position: 'relative',
                    animation: 'fadeInUp 0.22s ease',
                  }}
                >
                  <div style={{ position: 'absolute', top: '0', right: '0', width: '48px', height: '48px', background: 'var(--bg)', borderRadius: '0 22px 0 0', boxShadow: '0 1px 2px 0 rgba(0,0,0,0.06)' }} />
                  <div style={{ padding: '24px 24px 16px 0', display: 'flex', flexDirection: 'column', height: '100%' }}>
                    <div style={{ marginLeft: '24px', marginBottom: '16px' }}>
                      {getProgramIcon(idx)}
                    </div>
                    <div style={{ flex: 1 }}>
                      <h3 style={{
                        fontFamily: '"Archivo Black", sans-serif',
                        fontWeight: 700,
                        fontSize: '1.7rem',
                        margin: '0 0 8px 0',
                        color: 'var(--text)'
                      }}>
                        {program.name || 'Unnamed Program'}
                      </h3>
                      <p style={{
                        color: 'var(--muted)',
                        fontSize: '1.08rem',
                        marginBottom: '16px',
                        minHeight: '48px',
                      }}>
                        {(program.description || '').slice(0,180)}
                      </p>
                      <Link to={`/programs/${program._id ?? ''}`} className="btn btn-ghost" style={{ marginTop: '12px' }}>
                        Learn More
                      </Link>
                    </div>
                    {program.imageUrl &&
                      <img
                        src={program.imageUrl}
                        alt={`${program.name || 'Program'} banner`}
                        className="program-card-img"
                        width={600}
                        height={300}
                        style={{
                          marginTop: '16px',
                          borderRadius: '12px',
                          objectFit: 'cover',
                          width: '100%',
                          height: '160px',
                          boxShadow: '0 1px 9px 0 rgba(0,0,0,0.05)'
                        }}
                      />
                    }
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Section: How GIKI Programs Empower Students */}
      <section className="section" style={{ background: 'var(--surface-2)' }}>
        <div className="container">
          <div className="section-head">
            <div className="vertical-bar" style={{ background: 'var(--primary)', width: '8px', height: '48px', marginRight: '24px', borderRadius: '6px' }}></div>
            <h2>
              Empowering Academic Journeys
            </h2>
          </div>
          <div className="stats" style={{ marginTop: '40px', display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '32px', maxWidth: '940px' }}>
            <div className="stat-value" style={{ color: 'var(--primary)', fontWeight: 700, fontSize: '2.1rem' }}>20+</div>
            <div className="stat-value" style={{ color: 'var(--accent)', fontWeight: 700, fontSize: '2.1rem' }}>12K+</div>
            <div className="stat-value" style={{ color: 'var(--secondary)', fontWeight: 700, fontSize: '2.1rem' }}>65</div>
            <div className="stat-label" style={{ color: 'var(--muted)', fontSize: '1.1rem', marginTop: '4px' }}>Major degrees offered</div>
            <div className="stat-label" style={{ color: 'var(--muted)', fontSize: '1.1rem', marginTop: '4px' }}>Active GIKI students</div>
            <div className="stat-label" style={{ color: 'var(--muted)', fontSize: '1.1rem', marginTop: '4px' }}>Countries represented</div>
          </div>
          <div style={{ marginTop: '40px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px', alignItems: 'center' }}>
            <div>
              <ul style={{ fontSize: '1.13rem', color: 'var(--text)', paddingLeft: '2px', marginBottom: '0', lineHeight: '1.8' }}>
                <li>Project-driven curriculum blending theory and real-world practice</li>
                <li>Faculty mentorship and small group learning</li>
                <li>Labs for robotics, entrepreneurship and environmental sciences</li>
                <li>Collaborative spaces for coding, design, research and debate</li>
                <li>Global exchange opportunities</li>
              </ul>
            </div>
            <img
              src="https://live.staticflickr.com/7422/12369089904_166e8573d5_b.jpg"
              alt="GIKI students collaborating in campus commons"
              width={600}
              height={400}
              style={{ borderRadius: '18px', boxShadow: '0 1px 9px 0 rgba(0,0,0,0.09)', objectFit: 'cover', width: '100%', height: '340px' }}
            />
          </div>
        </div>
      </section>

      {/* Section: Find Your Fit — Steps to Explore Departments */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div className="vertical-bar" style={{ background: 'var(--primary)', width: '8px', height: '48px', marginRight: '24px', borderRadius: '6px' }}></div>
            <h2>
              Find Your Academic Fit
            </h2>
          </div>
          <div style={{ marginTop: '28px', display: 'flex', flexWrap: 'wrap', gap: '40px' }}>
            <div className="step" style={{ flex: '1 1 220px', minWidth: '220px', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '14px', padding: '32px 22px', boxShadow: '0 1px 8px 0 rgba(0,0,0,0.08)' }}>
              <div className="step-num" style={{ color: 'var(--primary)', fontWeight: 700, fontSize: '2.2rem', marginBottom: '12px' }}>1</div>
              <div style={{ fontWeight: 500, fontSize: '1.15rem', color: 'var(--text)' }}>Browse all academic programs</div>
              <div style={{ color: 'var(--muted)', marginTop: '6px' }}>Read details and see which match your interests.</div>
            </div>
            <div className="step" style={{ flex: '1 1 220px', minWidth: '220px', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '14px', padding: '32px 22px', boxShadow: '0 1px 8px 0 rgba(0,0,0,0.08)' }}>
              <div className="step-num" style={{ color: 'var(--secondary)', fontWeight: 700, fontSize: '2.2rem', marginBottom: '12px' }}>2</div>
              <div style={{ fontWeight: 500, fontSize: '1.15rem', color: 'var(--text)' }}>Meet faculty and students</div>
              <div style={{ color: 'var(--muted)', marginTop: '6px' }}>Connect with current members for insights & advice.</div>
            </div>
            <div className="step" style={{ flex: '1 1 220px', minWidth: '220px', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '14px', padding: '32px 22px', boxShadow: '0 1px 8px 0 rgba(0,0,0,0.08)' }}>
              <div className="step-num" style={{ color: 'var(--accent)', fontWeight: 700, fontSize: '2.2rem', marginBottom: '12px' }}>3</div>
              <div style={{ fontWeight: 500, fontSize: '1.15rem', color: 'var(--text)' }}>Apply or visit campus</div>
              <div style={{ color: 'var(--muted)', marginTop: '6px' }}>Start the application or schedule a campus tour.</div>
            </div>
          </div>
          <div style={{ marginTop: '40px', textAlign: 'center' }}>
            <Link to="/admissions" className="btn btn-primary">
              Begin Application Process
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export default Programs;