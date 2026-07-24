import React, { useState, useEffect } from 'react';
import axios from 'axios';

// Faculty sample data (use the real photo library with campus + people imagery)
const facultyProfiles = [
  {
    name: 'Prof. Sarah Hussain',
    title: 'Dean of Engineering',
    bio: 'A distinguished leader driving innovation in student-centered research and cutting-edge teaching for over 18 years at GIKI.',
    imageUrl: 'https://live.staticflickr.com/7422/12369089904_166e8573d5_b.jpg',
  },
  {
    name: 'Dr. Umar Karim',
    title: 'Director, Computer Science',
    bio: 'Renowned expert in AI and machine learning, dedicated to fostering global collaborations and interdisciplinary excellence.',
    imageUrl: 'https://live.staticflickr.com/7422/12369089904_166e8573d5_b.jpg',
  },
  {
    name: 'Dr. Maria Tariq',
    title: 'Associate Professor, Materials Science',
    bio: 'Pioneer in sustainable technologies, inspiring students through energetic, hands-on lab learning and mentoring.',
    imageUrl: 'https://live.staticflickr.com/7422/12369089904_166e8573d5_b.jpg',
  },
  {
    name: 'Prof. Rehan Siddiqui',
    title: 'Head of Student Affairs',
    bio: 'A champion for student wellbeing, vibrant academic life, and inclusive campus opportunities for all.',
    imageUrl: 'https://live.staticflickr.com/7422/12369089904_166e8573d5_b.jpg',
  },
];

function About() {
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    axios
      .get('/api/testimonials')
      .then((res) => {
        if (mounted) {
          setTestimonials(Array.isArray(res.data) ? res.data : []);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (mounted) {
          setError('Failed to load testimonials');
          setLoading(false);
        }
      });
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <>
      {/* Page Hero: compact, with city-campus aerial from library */}
      <section className="hero" style={{ minHeight: '320px', position: 'relative', overflow: 'hidden' }}>
        <img
          className="hero-bg"
          src="https://live.staticflickr.com/7422/12369089904_166e8573d5_b.jpg"
          alt="Modern university campus aerial"
          width={1600}
          height={900}
          style={{ objectFit: 'cover', filter: 'brightness(0.99) saturate(1.12)' }}
        />
        {/* Bauhaus geometric illustration accent */}
        <svg
          viewBox="0 0 220 320"
          width="220"
          height="320"
          aria-hidden="true"
          style={{
            position: 'absolute',
            right: 0,
            top: 0,
            zIndex: 3,
            filter: 'drop-shadow(0 16px 32px rgba(1,119,183,0.14))',
            pointerEvents: 'none',
            opacity: 0.85,
          }}
        >
          <polygon points="0,0 220,0 220,320" fill="#e5ecf4" />
          <rect x="190" y="40" width="14" height="160" fill="#0177b7" />
          <rect x="190" y="220" width="14" height="60" fill="#fab700" />
        </svg>
        <div className="container" style={{ position: 'relative', zIndex: 2, paddingTop: '64px', paddingBottom: '64px', maxWidth: 720 }}>
          <span className="eyebrow" style={{ color: 'var(--accent)', fontWeight: 500, letterSpacing: '0.02em', fontSize: '1.07rem', marginBottom: '12px', display: 'block' }}>
            Our Story
          </span>
          <h1>
            <span style={{ borderLeft: '8px solid var(--primary)', paddingLeft: '12px', marginRight: '8px', fontWeight: 700 }}>GIKI</span>
            — Shaping <span className="gradient-text" style={{ background: 'linear-gradient(135deg, var(--secondary), var(--accent))' }}>progressive futures</span> in Pakistan.
          </h1>
          <p className="hero-subtitle" style={{ marginTop: '16px', fontWeight: 400, color: 'var(--muted)' }}>
            Championing academic excellence, vibrant campus life, and global impact since 1993.
          </p>
        </div>
      </section>

      {/* Section 1: Mission, Values, Academic Excellence (with stats) */}
      <section className="section" style={{ background: 'var(--surface-2)' }}>
        <div className="container">
          <div className="section-head" style={{ display: 'flex', alignItems: 'center', marginBottom: '40px' }}>
            <div style={{ width: '18px', height: '56px', background: 'var(--primary)', borderRadius: '8px', marginRight: '24px' }} />
            <h2 style={{ fontFamily: '"Archivo Black", sans-serif', fontWeight: 700 }}>
              Our Mission & Values
            </h2>
          </div>
          <div className="grid-2" style={{ gap: '40px' }}>
            <div>
              <p style={{ fontSize: '1.17rem', lineHeight: 1.65, marginBottom: '16px', color: 'var(--text)' }}>
                GIKI strives to cultivate forward-thinking leaders, empower diverse talent, and build a collaborative research-driven environment for global advancement.
              </p>
              <ul style={{ color: 'var(--muted)', fontSize: '1.11rem', marginLeft: '24px', marginBottom: '24px', listStyleType: 'disc' }}>
                <li style={{ marginBottom: '8px' }}><span style={{ color: 'var(--primary)', fontWeight: 600 }}>Academic Excellence</span> — Rigorous learning and research innovation.</li>
                <li style={{ marginBottom: '8px' }}><span style={{ color: 'var(--accent)', fontWeight: 600 }}>Integrity & Curiosity</span> — Fostering honesty, openness, and creative exploration.</li>
                <li style={{ marginBottom: '8px' }}><span style={{ color: 'var(--secondary)', fontWeight: 600 }}>Community Impact</span> — Committed to sustainability and inclusivity.</li>
              </ul>
              <a href="/programs" className="btn btn-primary" style={{ marginTop: '8px' }}>
                Discover our academic journey
              </a>
            </div>
            {/* Stats block */}
            <div className="stats" style={{ background: 'var(--surface)', borderRadius: '12px', boxShadow: '0 2px 18px 0 rgba(1,119,183,0.06)', padding: '32px', border: '1px solid var(--border)', minWidth: '0' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }}>
                <div>
                  <div className="stat-value" style={{ color: 'var(--primary)', fontSize: '2.3rem', fontWeight: 700 }}>30+</div>
                  <div className="stat-label" style={{ color: 'var(--muted)', fontSize: '1rem' }}>Programs</div>
                </div>
                <div>
                  <div className="stat-value" style={{ color: 'var(--accent)', fontSize: '2.3rem', fontWeight: 700 }}>8,000+</div>
                  <div className="stat-label" style={{ color: 'var(--muted)', fontSize: '1rem' }}>Alumni</div>
                </div>
                <div>
                  <div className="stat-value" style={{ color: 'var(--secondary)', fontSize: '2.3rem', fontWeight: 700 }}>100+</div>
                  <div className="stat-label" style={{ color: 'var(--muted)', fontSize: '1rem' }}>Research Labs</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Grid dots motif (subtle, absolutely positioned) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 180 40"
          width="180"
          height="40"
          style={{
            position: 'absolute',
            left: '15%',
            top: '0',
            zIndex: 0,
            opacity: 0.08,
            pointerEvents: 'none',
          }}
        >
          <circle cx="15" cy="20" r="4" fill="var(--primary)" />
          <circle cx="45" cy="20" r="4" fill="var(--accent)" />
          <circle cx="75" cy="20" r="4" fill="var(--secondary)" />
          <circle cx="105" cy="20" r="4" fill="var(--primary)" />
          <circle cx="135" cy="20" r="4" fill="var(--accent)" />
          <circle cx="165" cy="20" r="4" fill="var(--secondary)" />
        </svg>
      </section>

      {/* Section 2: University History and Academic Excellence */}
      <section className="section">
        <div className="container">
          <div className="section-head" style={{ display: 'flex', alignItems: 'center', marginBottom: '40px' }}>
            <div style={{ width: '18px', height: '56px', background: 'var(--primary)', borderRadius: '8px', marginRight: '24px' }} />
            <h2 style={{ fontFamily: '"Archivo Black", sans-serif', fontWeight: 700 }}>
              Our Journey Since 1993
            </h2>
          </div>
          <div className="grid-2" style={{ gap: '56px' }}>
            <div>
              <div style={{ marginBottom: '24px' }}>
                <h3 style={{ fontFamily: '"Archivo Black", sans-serif', fontWeight: 700, marginBottom: '8px' }}>Roots of Progress</h3>
                <p style={{ color: 'var(--muted)', fontSize: '1.08rem', lineHeight: 1.6 }}>
                  Founded in 1993, GIKI has become Pakistan’s most progressive university, blending rigorous academics with real-world impact and a cosmopolitan spirit. Our campus pulses with innovation, from pioneering engineering to sustainable solutions that shape the future.
                </p>
              </div>
              <div>
                <h3 style={{ fontFamily: '"Archivo Black", sans-serif', fontWeight: 700, marginBottom: '8px' }}>Academic Excellence</h3>
                <p style={{ color: 'var(--muted)', fontSize: '1.08rem', lineHeight: 1.6 }}>
                  GIKI’s faculty empower student-driven research and inspire curiosity beyond the classroom. Our multi-disciplinary ethos connects fields, unlocking limitless possibilities for graduates and society.
                </p>
              </div>
            </div>
            <div>
              {/* Campus/people imagery */}
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', minWidth: '0' }}>
                <img
                  src="https://live.staticflickr.com/7422/12369089904_166e8573d5_b.jpg"
                  width={280}
                  height={140}
                  alt="GIKI main campus — modern academic buildings"
                  style={{ objectFit: 'cover', borderRadius: '18px', boxShadow: '0 8px 32px rgba(0,0,0,0.07)', border: '2px solid var(--border)' }}
                />
                <img
                  src="https://live.staticflickr.com/7422/12369089904_166e8573d5_b.jpg"
                  width={140}
                  height={140}
                  alt="GIKI students collaborating"
                  style={{ objectFit: 'cover', borderRadius: '18px', boxShadow: '0 4px 20px rgba(1,119,183,0.09)', border: '2px solid var(--border)' }}
                />
                <img
                  src="https://live.staticflickr.com/7422/12369089904_166e8573d5_b.jpg"
                  width={140}
                  height={140}
                  alt="Student-led high-tech lab"
                  style={{ objectFit: 'cover', borderRadius: '18px', boxShadow: '0 6px 24px rgba(50,182,121,0.13)', border: '2px solid var(--border)' }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Faculty and Staff Profiles (vibrant photo grid) */}
      <section className="section" style={{ background: 'var(--surface)' }}>
        <div className="container">
          <div className="section-head" style={{ display: 'flex', alignItems: 'center', marginBottom: '40px' }}>
            <div style={{ width: '18px', height: '56px', background: 'var(--primary)', borderRadius: '8px', marginRight: '24px' }} />
            <h2 style={{ fontFamily: '"Archivo Black", sans-serif', fontWeight: 700 }}>
              Meet Our Faculty & Staff
            </h2>
          </div>
          <div className="grid-4" style={{ gap: '32px' }}>
            {facultyProfiles.map((profile, idx) => (
              <div className="card" key={idx} style={{
                borderLeft: `8px solid ${['var(--primary)', 'var(--secondary)', 'var(--accent)', 'var(--primary)'][idx % 4]}`,
                borderRadius: '18px',
                boxShadow: '0 6px 26px rgba(1,119,183,0.07)',
                minWidth: '0'
              }}>
                <img
                  src={profile.imageUrl}
                  alt={`Portrait of ${profile.name}`}
                  width={120}
                  height={120}
                  style={{
                    objectFit: 'cover',
                    borderRadius: '14px',
                    width: '120px',
                    height: '120px',
                    margin: '24px 0 0 24px',
                    boxShadow: '0 1px 8px rgba(1,119,183,0.15)'
                  }}
                />
                <div style={{ padding: '24px' }}>
                  <div style={{ fontWeight: 700, fontSize: '1.21rem', color: 'var(--text)', fontFamily: '"Archivo Black", sans-serif', marginBottom: '6px' }}>{profile.name}</div>
                  <span className="badge" style={{ background: 'var(--primary)', color: 'white', fontSize: '0.94rem', padding: '4px 16px', borderRadius: '24px', fontWeight: 500, marginBottom: '8px', display: 'inline-block' }}>
                    {profile.title}
                  </span>
                  <p style={{ color: 'var(--muted)', fontSize: '1.05rem', marginTop: '8px', minHeight: '54px' }}>
                    {profile.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Academic Life Testimonials (real, vibrant, from API) */}
      <section className="section" style={{ background: 'var(--surface-2)' }}>
        <div className="container">
          <div className="section-head" style={{ display: 'flex', alignItems: 'center', marginBottom: '40px' }}>
            <div style={{ width: '18px', height: '56px', background: 'var(--primary)', borderRadius: '8px', marginRight: '24px' }} />
            <h2 style={{ fontFamily: '"Archivo Black", sans-serif', fontWeight: 700 }}>
              Voices from Our Campus
            </h2>
          </div>
          {loading ? (
            <div style={{ minHeight: '108px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span className="spinner" style={{ width: '34px', height: '34px', border: '4px solid var(--accent)', borderRadius: '50%', borderTop: '4px solid var(--primary)', animation: 'spin 1.1s linear infinite' }} aria-label="Loading" />
              <style>
                {`@keyframes spin { 100% { transform: rotate(360deg); } }`}
              </style>
            </div>
          ) : error ? (
            <div style={{ color: 'var(--muted)', fontSize: '1.07rem', padding: '24px' }}>{error}</div>
          ) : testimonials.length === 0 ? (
            <div style={{ color: 'var(--muted)', fontSize: '1.07rem', padding: '24px' }}>
              No testimonials yet. Hear from our students and alumni soon!
            </div>
          ) : (
            <div className="grid-3" style={{ gap: '34px' }}>
              {testimonials.map((t, i) => (
                <div className="testimonial-card" key={i} style={{
                  borderLeft: `8px solid ${['var(--accent)', 'var(--primary)', 'var(--secondary)'][i % 3]}`,
                  borderRadius: '18px',
                  boxShadow: '0 8px 24px rgba(50,182,121,0.12)',
                  background: 'var(--surface)',
                  padding: '24px',
                  minWidth: '0'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '10px' }}>
                    <img
                      src={t.avatarUrl || 'https://i.pravatar.cc/300?img=1'}
                      alt={t.author || 'Student'}
                      width={48}
                      height={48}
                      style={{
                        borderRadius: '50%',
                        objectFit: 'cover',
                        border: '2px solid var(--border)',
                        width: '48px',
                        height: '48px'
                      }}
                    />
                    <div style={{ fontWeight: 600, color: 'var(--text)', fontSize: '1.11rem' }}>{t.author || 'Anonymous'}</div>
                  </div>
                  <div style={{ color: 'var(--muted)', fontSize: '1.04rem', lineHeight: 1.68 }}>
                    “{(t.text || '').slice(0, 260)}”
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export default About;