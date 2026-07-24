import React, { useState, useEffect } from 'react';
import axios from 'axios';

const galleryImages = [
  {
    src: 'https://live.staticflickr.com/7422/12369089904_166e8573d5_b.jpg',
    alt: 'GIKI campus aerial view',
    width: 600,
    height: 400,
    caption: 'Campus at sunrise',
  },
  {
    src: 'https://live.staticflickr.com/7422/12369089904_166e8573d5_b.jpg',
    alt: 'Students collaborating in lab',
    width: 600,
    height: 400,
    caption: 'Tech Lab Collaboration',
  },
  {
    src: 'https://live.staticflickr.com/7422/12369089904_166e8573d5_b.jpg',
    alt: 'GIKI dormitory lounge',
    width: 600,
    height: 400,
    caption: 'Modern Dorm Facilities',
  },
  {
    src: 'https://live.staticflickr.com/7422/12369089904_166e8573d5_b.jpg',
    alt: 'Sports complex',
    width: 600,
    height: 400,
    caption: 'Sports Complex',
  },
];

const clubs = [
  {
    name: 'Robotics Club',
    icon: (
      <svg className="feature-icon" width="44" height="44" fill="none" viewBox="0 0 44 44">
        <rect x="3" y="11" width="38" height="22" rx="6" stroke="var(--primary)" strokeWidth="2.5" />
        <circle cx="13" cy="22" r="4" fill="var(--accent)" />
        <circle cx="31" cy="22" r="4" fill="var(--secondary)" />
        <rect x="18" y="17" width="8" height="10" rx="3" fill="var(--surface-2)" />
      </svg>
    ),
    desc: 'Design, build, and compete with cutting-edge robots. GIKI’s flagship STEM club with workshops and national contests.',
    color: '--primary',
  },
  {
    name: 'Literary Society',
    icon: (
      <svg className="feature-icon" width="44" height="44" fill="none" viewBox="0 0 44 44">
        <rect x="6" y="8" width="32" height="28" rx="4" stroke="var(--secondary)" strokeWidth="2.5" />
        <path d="M12 14h20v4H12v-4z" fill="var(--surface-2)" />
        <rect x="12" y="22" width="20" height="8" rx="2" fill="var(--accent)" />
      </svg>
    ),
    desc: 'Poetry slams, debates, and creative workshops. Enrich your voice and connect with writers across campus.',
    color: '--secondary',
  },
  {
    name: 'Adventure & Trekking Club',
    icon: (
      <svg className="feature-icon" width="44" height="44" fill="none" viewBox="0 0 44 44">
        <polygon points="22,8 36,36 8,36" stroke="var(--accent)" strokeWidth="2.5" fill="var(--surface-2)" />
        <circle cx="22" cy="22" r="4" fill="var(--primary)" />
      </svg>
    ),
    desc: 'Explore nature, organize treks and travel—fostering leadership, resilience, and lifelong memories.',
    color: '--accent',
  },
];

const facilities = [
  {
    name: 'Innovation Labs',
    icon: (
      <svg className="feature-icon" width="44" height="44" fill="none" viewBox="0 0 44 44">
        <rect x="8" y="12" width="28" height="20" rx="4" stroke="var(--primary)" strokeWidth="2.0" />
        <rect x="18" y="20" width="8" height="6" rx="2" fill="var(--accent)" />
      </svg>
    ),
    desc: 'State-of-the-art laboratories for engineering, data science, and AI. Run hands-on projects with faculty mentors.',
    color: '--primary',
  },
  {
    name: 'Modern Residences',
    icon: (
      <svg className="feature-icon" width="44" height="44" fill="none" viewBox="0 0 44 44">
        <rect x="6" y="17" width="32" height="17" rx="3" stroke="var(--secondary)" strokeWidth="2" />
        <polygon points="22,8 38,17 6,17" fill="var(--surface-2)" />
      </svg>
    ),
    desc: 'Contemporary dorms with vibrant social spaces, Wi-Fi, and close-knit living for students from across the globe.',
    color: '--secondary',
  },
  {
    name: 'Sports Complex',
    icon: (
      <svg className="feature-icon" width="44" height="44" fill="none" viewBox="0 0 44 44">
        <ellipse cx="22" cy="22" rx="14" ry="8" stroke="var(--accent)" strokeWidth="2" />
        <circle cx="22" cy="22" r="3" fill="var(--primary)" />
      </svg>
    ),
    desc: 'Multipurpose courts, fitness center, swimming pool—championing healthy minds and bodies with year-round events.',
    color: '--accent',
  },
];

function LoadingSpinner() {
  return (
    <div style={{ display: 'flex', justifyContent: 'center', padding: '40px' }}>
      <div className="spinner" aria-label="Loading" />
    </div>
  );
}

function TestimonialGrid() {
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
      .catch(() => {
        if (mounted) {
          setError('Unable to load testimonials currently.');
          setLoading(false);
        }
      });
    return () => {
      mounted = false;
    };
  }, []);

  if (loading) return <LoadingSpinner />;
  if (error)
    return (
      <div style={{ color: 'var(--muted)', textAlign: 'center', padding: '32px' }}>
        {error}
      </div>
    );
  if (!testimonials.length)
    return (
      <div style={{ color: 'var(--muted)', textAlign: 'center', padding: '32px' }}>
        No testimonials found.
      </div>
    );

  return (
    <div className="grid-3">
      {testimonials.map((t, i) => (
        <div className="testimonial-card" key={i}>
          <img
            src={t.avatarUrl || 'https://i.pravatar.cc/300?img=' + ((i % 12) + 1)}
            alt={t.author ? `${t.author} avatar` : 'Anonymous avatar'}
            width={68}
            height={68}
            style={{
              borderRadius: '50%',
              objectFit: 'cover',
              marginBottom: '16px',
              boxShadow: '0 2px 8px rgba(50, 182, 121, 0.08)',
            }}
          />
          <div className="stat-label" style={{ fontWeight: 700, color: 'var(--text)', fontFamily: '"Archivo Black", sans-serif', fontSize: '1.09rem' }}>
            {t.author || 'Anonymous'}
          </div>
          <div className="stat-value" style={{ color: 'var(--muted)', lineHeight: 1.7, marginTop: '8px', fontSize: '1.07rem' }}>
            “{t.text?.slice(0, 180) ?? '—'}”
          </div>
        </div>
      ))}
    </div>
  );
}

export default function CampusLife() {
  // Animate sections on entrance
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <>
      {/* Compact page hero */}
      <section className="hero" style={{ position: 'relative', minHeight: '340px', marginBottom: '0' }}>
        <img
          className="hero-bg"
          src="https://live.staticflickr.com/7422/12369089904_166e8573d5_b.jpg"
          alt="City campus aerial view"
          width={1600}
          height={900}
          style={{
            objectFit: 'cover',
            filter: 'brightness(1.13) saturate(1.15)',
            mixBlendMode: 'multiply',
            zIndex: 0,
          }}
        />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="section-head" style={{ marginTop: '36px', marginBottom: '12px', display: 'flex', alignItems: 'center' }}>
            <div style={{
              width: '8px',
              height: '44px',
              background: 'var(--primary)',
              borderRadius: '8px',
              marginRight: '24px',
              boxShadow: '0 3px 16px rgba(1, 119, 183, 0.09)'
            }} />
            <h1 style={{
              fontFamily: '"Archivo Black", sans-serif',
              fontWeight: 700,
              fontSize: 'clamp(2.2rem, 5vw, 3.1rem)',
              color: 'var(--text)',
              letterSpacing: '0.01em',
              margin: 0,
            }}>
              Life at <span className="gradient-text" style={{ background: 'linear-gradient(90deg,var(--secondary),var(--accent))' }}>GIKI</span>
            </h1>
          </div>
          <p className="hero-subtitle" style={{
            fontSize: 'clamp(1.05rem,2vw,1.19rem)',
            color: 'var(--muted)',
            fontWeight: 500,
            marginBottom: '20px'
          }}>
            Discover vibrant clubs, cutting-edge facilities, and unforgettable moments on our campus.
          </p>
        </div>
        {/* Geometric Bauhaus accent right edge */}
        <svg
          width="120"
          height="240"
          viewBox="0 0 120 240"
          style={{
            position: 'absolute',
            right: 0,
            top: 0,
            zIndex: 2,
            opacity: 0.18,
            pointerEvents: 'none'
          }}>
          <polygon points="0,0 120,0 120,140" fill="#0177b7"/>
          <polygon points="60,100 120,140 120,240 80,180" fill="#fab700"/>
        </svg>
      </section>

      {/* Clubs & Societies */}
      <section className="section" style={{ animation: mounted ? 'fade-slide-in 0.5s' : 'none' }}>
        <div className="container">
          <div className="section-head" style={{ marginBottom: '36px' }}>
            <div style={{
              width: '8px',
              height: '36px',
              background: 'var(--primary)',
              borderRadius: '8px',
              marginRight: '18px',
              display: 'inline-block',
              verticalAlign: 'middle'
            }} />
            <h2 style={{ fontFamily: '"Archivo Black", sans-serif', fontWeight: 700, fontSize: 'clamp(2.1rem,4vw,2.7rem)', color: 'var(--text)', margin: 0 }}>
              Explore student <span className="gradient-text" style={{ background: 'linear-gradient(90deg,var(--accent),var(--secondary))' }}>clubs</span>
            </h2>
          </div>
          <p style={{ color: 'var(--muted)', fontSize: 'clamp(1.05rem,2vw,1.13rem)', marginBottom: '32px', maxWidth: '790px' }}>
            At GIKI, our clubs inspire discovery—whether you’re engineering a robot, trekking the hills, or sharing a verse. Lead, connect, and grow in a diverse, collaborative community.
          </p>
          <div className="grid-3">
            {clubs.map((club, idx) => (
              <div className="feature-card" key={club.name} style={{
                borderLeft: `6px solid var(${club.color})`,
                borderTopRightRadius: '22px',
                transition: 'box-shadow 0.18s',
                boxShadow: '0 6px 24px rgba(23,37,66,0.08)'
              }}>
                <div>
                  {club.icon}
                </div>
                <div style={{ fontFamily: '"Archivo Black", sans-serif', color: 'var(--text)', fontWeight: 700, fontSize: '1.29rem', marginTop: '16px', marginBottom: '6px' }}>
                  {club.name}
                </div>
                <div style={{ color: 'var(--muted)', fontSize: '1.07rem', marginBottom: '10px' }}>
                  {club.desc}
                </div>
                <span className="badge" style={{ background: `var(${club.color})`, color: '#fff', fontWeight: 500, fontSize: '0.97rem', padding: '4px 12px', borderRadius: '14px' }}>
                  Join Now
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Facilities Section */}
      <section className="section" style={{ animation: mounted ? 'fade-slide-in 0.7s' : 'none' }}>
        <div className="container">
          <div className="section-head" style={{ marginBottom: '36px' }}>
            <div style={{
              width: '8px',
              height: '36px',
              background: 'var(--primary)',
              borderRadius: '8px',
              marginRight: '18px',
              display: 'inline-block',
              verticalAlign: 'middle'
            }} />
            <h2 style={{ fontFamily: '"Archivo Black", sans-serif', fontWeight: 700, fontSize: 'clamp(2.1rem,4vw,2.7rem)', color: 'var(--text)', margin: 0 }}>
              World-class <span className="gradient-text" style={{ background: 'linear-gradient(90deg,var(--primary), var(--accent))' }}>facilities</span>
            </h2>
          </div>
          <p style={{ color: 'var(--muted)', fontSize: 'clamp(1.05rem,2vw,1.13rem)', marginBottom: '32px', maxWidth: '790px' }}>
            From innovation labs to modern residences, GIKI’s campus empowers students with technology, comfort, and wellness—built for learning and living at the frontier.
          </p>
          <div className="grid-3">
            {facilities.map((facility, idx) => (
              <div className="feature-card" key={facility.name} style={{
                borderLeft: `6px solid var(${facility.color})`,
                borderTopRightRadius: '22px',
                transition: 'box-shadow 0.16s',
                boxShadow: '0 5px 20px rgba(32,182,121,0.06)'
              }}>
                <div>
                  {facility.icon}
                </div>
                <div style={{ fontFamily: '"Archivo Black", sans-serif', color: 'var(--text)', fontWeight: 700, fontSize: '1.17rem', marginTop: '14px', marginBottom: '4px' }}>
                  {facility.name}
                </div>
                <div style={{ color: 'var(--muted)', fontSize: '1.07rem', marginBottom: '10px' }}>
                  {facility.desc}
                </div>
                <span className="badge" style={{ background: `var(${facility.color})`, color: '#fff', fontWeight: 500, fontSize: '0.96rem', padding: '4px 13px', borderRadius: '14px' }}>
                  View Details
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section" style={{ animation: mounted ? 'fade-slide-in 0.9s' : 'none' }}>
        <div className="container">
          <div className="section-head" style={{ marginBottom: '36px' }}>
            <div style={{
              width: '8px',
              height: '36px',
              background: 'var(--primary)',
              borderRadius: '8px',
              marginRight: '18px',
              display: 'inline-block',
              verticalAlign: 'middle'
            }} />
            <h2 style={{ fontFamily: '"Archivo Black", sans-serif', fontWeight: 700, fontSize: 'clamp(2.1rem,4vw,2.7rem)', color: 'var(--text)', margin: 0 }}>
              Student <span className="gradient-text" style={{ background: 'linear-gradient(90deg,var(--accent),var(--primary))' }}>voices</span>
            </h2>
          </div>
          <p style={{ color: 'var(--muted)', fontSize: 'clamp(1.05rem,2vw,1.13rem)', marginBottom: '32px', maxWidth: '780px' }}>
            Hear from real students on how GIKI’s environment, opportunities, and friendships have shaped their journeys.
          </p>
          <TestimonialGrid />
        </div>
      </section>

      {/* Gallery Section */}
      <section className="section" style={{ animation: mounted ? 'fade-slide-in 1.1s' : 'none', marginBottom: '32px' }}>
        <div className="container">
          <div className="section-head" style={{ marginBottom: '36px' }}>
            <div style={{
              width: '8px',
              height: '36px',
              background: 'var(--primary)',
              borderRadius: '8px',
              marginRight: '18px',
              display: 'inline-block',
              verticalAlign: 'middle'
            }} />
            <h2 style={{ fontFamily: '"Archivo Black", sans-serif', fontWeight: 700, fontSize: 'clamp(2.1rem,4vw,2.7rem)', color: 'var(--text)', margin: 0 }}>
              Campus <span className="gradient-text" style={{ background: 'linear-gradient(90deg,var(--secondary),var(--accent))' }}>gallery</span>
            </h2>
          </div>
          <p style={{ color: 'var(--muted)', fontSize: 'clamp(1.05rem,2vw,1.13rem)', marginBottom: '28px', maxWidth: '780px' }}>
            Experience the energy and diversity of GIKI—from collaborative classrooms to outdoor spaces, all designed for community.
          </p>
          <div className="grid-4" style={{ gap: '28px' }}>
            {galleryImages.map((img, idx) => (
              <div className="card" key={idx} style={{
                overflow: 'hidden',
                borderRadius: '18px',
                boxShadow: '0 2px 9px rgba(1,119,183,0.09)',
                border: '1px solid var(--border)',
                background: 'var(--surface)',
                position: 'relative',
                minHeight: '210px',
              }}>
                <img
                  src={img.src}
                  alt={img.alt}
                  width={img.width}
                  height={img.height}
                  loading="lazy"
                  style={{
                    width: '100%',
                    height: '170px',
                    objectFit: 'cover',
                    borderRadius: '16px 16px 0 0',
                  }}
                />
                <div style={{
                  padding: '18px 12px',
                  color: 'var(--text)',
                  fontWeight: 500,
                  fontFamily: '"Inter",sans-serif',
                  fontSize: '1.07rem',
                  letterSpacing: '0.003em',
                }}>
                  {img.caption}
                </div>
              </div>
            ))}
          </div>
          <div className="hero-actions" style={{ marginTop: '36px', textAlign: 'center' }}>
            <a
              href="/about"
              className="btn btn-primary"
              style={{
                marginRight: '14px',
                fontWeight: 700,
                fontSize: '1.13rem',
                textDecoration: 'none',
                transition: 'all 0.15s',
              }}
            >
              Learn more about GIKI life
            </a>
            <a
              href="/admissions"
              className="btn btn-secondary"
              style={{
                fontWeight: 700,
                fontSize: '1.13rem',
                textDecoration: 'none',
                transition: 'all 0.15s',
              }}
            >
              Apply for admission
            </a>
          </div>
        </div>
      </section>
    </>
  );
}