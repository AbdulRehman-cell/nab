import React, { useState, useEffect } from 'react';
import axios from 'axios';

function Home() {
  // Programs preview: show top 3 programs
  const [programs, setPrograms] = useState([]);
  const [programsLoading, setProgramsLoading] = useState(true);
  const [programsError, setProgramsError] = useState(null);

  // Testimonials: fetch top 3
  const [testimonials, setTestimonials] = useState([]);
  const [testimonialsLoading, setTestimonialsLoading] = useState(true);
  const [testimonialsError, setTestimonialsError] = useState(null);

  useEffect(() => {
    let mounted = true;
    setProgramsLoading(true);
    axios.get('/api/programs')
      .then(res => {
        if (mounted) {
          setPrograms((res.data || []).slice(0, 3));
          setProgramsLoading(false);
        }
      })
      .catch(err => {
        setProgramsError('Could not load programs.');
        setProgramsLoading(false);
      });
    return () => { mounted = false; };
  }, []);

  useEffect(() => {
    let mounted = true;
    setTestimonialsLoading(true);
    axios.get('/api/testimonials')
      .then(res => {
        if (mounted) {
          setTestimonials((res.data || []).slice(0, 3));
          setTestimonialsLoading(false);
        }
      })
      .catch(err => {
        setTestimonialsError('Could not load testimonials.');
        setTestimonialsLoading(false);
      });
    return () => { mounted = false; };
  }, []);

  // Stats
  const stats = [
    { value: '5,000+', label: 'Current Students' },
    { value: '27', label: 'Academic Programs' },
    { value: '120+', label: 'Global Faculty' },
    { value: '30', label: 'Years of Excellence' },
  ];

  // Features (Academic strengths)
  const features = [
    {
      icon: (
        <img
          src="https://live.staticflickr.com/7422/12369089904_166e8573d5_b.jpg"
          width="64"
          height="64"
          alt="Campus Icon"
          className="feature-icon"
          style={{ objectFit: 'cover', borderRadius: '12px' }}
        />
      ),
      title: "World-Class Campus",
      description: "State-of-the-art labs, lecture halls, and collaborative spaces foster innovation and learning."
    },
    {
      icon: (
        <svg width="48" height="48" viewBox="0 0 48 48" className="feature-icon" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="7" y="10" width="34" height="28" rx="6" stroke="var(--primary)" strokeWidth="3" fill="var(--surface-2)" />
          <path d="M24 13v19M17 32h14" stroke="var(--accent)" strokeWidth="2"/>
        </svg>
      ),
      title: "Academic Excellence",
      description: "Award-winning faculty, global partnerships, and academic rigor place GIKI among the world's elite."
    },
    {
      icon: (
        <svg width="48" height="48" viewBox="0 0 48 48" className="feature-icon" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="24" cy="24" r="20" stroke="var(--secondary)" strokeWidth="3" />
          <path d="M24 11v17l8 6" stroke="var(--primary)" strokeWidth="2"/>
        </svg>
      ),
      title: "Vibrant Student Life",
      description: "Diverse clubs, international events, sports and creative societies. GIKI is a community."
    }
  ];

  // Steps: Admissions process
  const steps = [
    { title: 'Explore Programs', desc: 'Find your ideal major and understand curriculum.' },
    { title: 'Apply Online', desc: 'Submit your application and supporting documents.' },
    { title: 'Interview & Decision', desc: 'Connect with our admissions team for next steps.' },
  ];

  // Gallery
  const galleryImages = [
    { src: "https://live.staticflickr.com/7422/12369089904_166e8573d5_b.jpg", alt: "GIKI campus aerial", width: 600, height: 400 },
    { src: "https://picsum.photos/seed/studentlife2/600/400", alt: "Students collaborating", width: 600, height: 400 },
    { src: "https://picsum.photos/seed/lab3/600/400", alt: "High-tech laboratory", width: 600, height: 400 },
    { src: "https://picsum.photos/seed/event4/600/400", alt: "University event hall", width: 600, height: 400 }
  ];

  // FAQ
  const faqs = [
    {
      q: 'What is the application deadline?',
      a: 'Applications close July 15th each year. Early decision applicants are prioritized.'
    },
    {
      q: 'Are scholarships available?',
      a: 'Yes. GIKI offers need-based and merit scholarships for aspiring students.'
    },
    {
      q: 'Can I visit the campus?',
      a: 'Absolutely! Campus visits and virtual tours can be scheduled anytime.'
    }
  ];

  // Handle reveal animations for sections (basic on-mount animations)
  useEffect(() => {
    // Just a simple fade-in class added per section for demo
    const sections = document.querySelectorAll('.section');
    sections.forEach((sec, idx) => {
      sec.classList.add('fade-in');
      sec.style.animationDelay = `${0.10 + idx*0.08}s`;
    });
  }, []);

  return (
    <>
      {/* HERO: edge-to-edge photo + illustration + accent + CTA */}
      <section className="hero">
        <img 
          className="hero-bg" 
          src="https://live.staticflickr.com/7422/12369089904_166e8573d5_b.jpg" 
          alt="Modern university campus aerial, GIKI" 
          width="1600" height="900"
        />
        <div className="container">
          <span className="eyebrow" style={{ color: 'var(--accent)', letterSpacing: '0.01em' }}>
            Progressive Education for a Global Future
          </span>
          <h1>
            Welcome to GIKI — <span className="gradient-text" style={{ background: 'linear-gradient(90deg,var(--secondary) 0%,var(--accent) 100%)' }}>shaping possibilities</span> in academia
          </h1>
          <p className="hero-subtitle" style={{ color: 'var(--muted)' }}>
            GIKI combines bold vision, technological talent, and a vibrant community in the heart of Pakistan’s academic landscape.
          </p>
          <div className="hero-actions">
            <a href="/admissions" className="btn btn-primary" style={{ minWidth: '160px' }}>
              Apply Now
            </a>
            <a href="/programs" className="btn btn-secondary" style={{ minWidth: '160px' }}>
              Explore Programs
            </a>
          </div>
        </div>
        {/* Bauhaus illustration accent right edge */}
        <svg style={{
          position: 'absolute', right: 0, top: '20%', height: '38vw', width: '12vw', zIndex: 3, pointerEvents: 'none', 
        }} viewBox="0 0 60 180" fill="none">
          <rect x="0" y="8" width="28" height="110" fill="var(--surface-2)" />
          <rect x="28" y="28" width="32" height="110" rx="16" fill="var(--secondary)" />
          <polygon points="10,170 54,130 54,170" fill="var(--accent)" />
        </svg>
      </section>

      {/* STATS band */}
      <section className="section" style={{ background: 'var(--surface-2)' }}>
        <div className="container">
          <div className="stats">
            {stats.map((stat, idx) => (
              <div key={stat.label} className="stat" style={{ animationDelay: `${.1 + idx*0.05}s` }}>
                <span className="stat-value" style={{ color: 'var(--primary)' }}>{stat.value}</span>
                <span className="stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT / Mission */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow" style={{ color: 'var(--primary)', letterSpacing: '0.01em' }}>About GIKI</span>
            <h2>
              <span className="vertical-bar" style={{ background: 'var(--primary)' }}></span>
              A mission <span className="gradient-text" style={{ background: 'linear-gradient(90deg,var(--accent) 0%,var(--secondary) 100%)' }}>to inspire</span> innovation
            </h2>
            <p>
              The Ghulam Ishaq Khan Institute (GIKI) is dedicated to cultivating academic excellence, intellectual curiosity, and global citizenship through cutting-edge research and transformative learning. Our vibrant campus and diverse community set benchmarks for higher education.
            </p>
          </div>
          <div className="grid-2 about-block">
            <div>
              <img
                src="https://live.staticflickr.com/7422/12369089904_166e8573d5_b.jpg"
                alt="GIKI students on campus"
                width="540"
                height="360"
                style={{ borderRadius: '18px', objectFit: 'cover' }}
              />
            </div>
            <div>
              <img
                src="https://picsum.photos/seed/staff2/540/360"
                alt="GIKI staff collaborating"
                width="540"
                height="360"
                style={{ borderRadius: '18px', objectFit: 'cover' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* FEATURE grid: Academic strengths */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow" style={{ color: 'var(--primary)' }}>Academic Strengths</span>
            <h2>
              <span className="vertical-bar" style={{ background: 'var(--primary)' }}></span>
              Why choose <span className="gradient-text" style={{ background: 'linear-gradient(90deg,var(--primary) 0%,var(--accent) 100%)' }}>GIKI?</span>
            </h2>
            <p>
              Our foundations: rigorous programs, advanced resources, and a thriving student network — all underpinned by excellence.
            </p>
          </div>
          <div className="grid-3">
            {features.map((feat, i) => (
              <div className="feature-card" key={i} style={{ borderLeft: `5px solid ${['var(--primary)','var(--secondary)','var(--accent)'][i]}` }}>
                {feat.icon}
                <div>
                  <h3>{feat.title}</h3>
                  <p>{feat.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ACADEMIC PROGRAMS preview */}
      <section className="section" id="programs-preview">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow" style={{ color: 'var(--primary)' }}>Academic Programs</span>
            <h2>
              <span className="vertical-bar" style={{ background: 'var(--primary)' }}></span>
              Find your <span className="gradient-text" style={{ background: 'linear-gradient(90deg,var(--secondary) 0%,var(--primary) 100%)' }}>academic path</span>
            </h2>
            <p>
              From engineering to management sciences, GIKI offers a spectrum of programs tailored to the next generation of leaders.
            </p>
          </div>
          <div className="grid-3">
            {programsLoading ? (
              Array.from({ length: 3 }).map((_v, idx) => (
                <div className="card program-card skeleton" key={idx} style={{ minHeight: '220px' }} />
              ))
            ) : programsError ? (
              <div style={{ color: 'var(--muted)', fontWeight: 500 }}>{programsError}</div>
            ) : programs.length === 0 ? (
              <div style={{ color: 'var(--muted)', fontWeight: 500 }}>
                No programs available.
              </div>
            ) : programs.map((prog, idx) => (
              <a href={`/programs`} className="card program-card" key={prog._id || idx} style={{
                display: 'block',
                borderLeft: `5px solid var(--primary)`,
                textDecoration: 'none',
              }}>
                <img
                  src={prog.imageUrl || "https://picsum.photos/seed/prog" + idx + "/400/240"}
                  alt={(prog.name || 'Program') + " image"}
                  width="400"
                  height="240"
                  style={{ borderRadius: '12px', objectFit: 'cover', marginBottom: '16px' }}
                />
                <h3 style={{ fontSize: '1.15rem', fontWeight: 700 }}>{prog.name || 'Program Name'}</h3>
                <p style={{ color: 'var(--muted)' }}>{prog.description || 'Explore this academic program at GIKI.'}</p>
              </a>
            ))}
          </div>
          <div style={{ marginTop: '24px', textAlign: 'center' }}>
            <a href="/programs" className="btn btn-secondary">View All Programs</a>
          </div>
        </div>
      </section>

      {/* CAMPUS LIFE showcase + gallery */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow" style={{ color: 'var(--primary)' }}>Life at GIKI</span>
            <h2>
              <span className="vertical-bar" style={{ background: 'var(--primary)' }}></span>
              Experience <span className="gradient-text" style={{ background: 'linear-gradient(90deg,var(--accent) 0%,var(--secondary) 100%)' }}>campus life</span>
            </h2>
            <p>
              Clubs, events, labs, sports — discover a culture that celebrates diversity and collaboration.
            </p>
          </div>
          <div className="grid-4 gallery-row">
            {galleryImages.map((img, idx) => (
              <img 
                key={idx}
                src={img.src}
                width={img.width}
                height={img.height}
                alt={img.alt}
                style={{ borderRadius: '14px', objectFit: 'cover', aspectRatio: '3/2', boxShadow: '0 4px 16px rgba(15,42,61,0.10)' }}
              />
            ))}
          </div>
          <div style={{ marginTop: '24px', textAlign: 'center' }}>
            <div className="video-embed" style={{ maxWidth: '640px', margin: '24px auto 0 auto' }}>
              <iframe 
                width="640"
                height="360"
                src="https://www.youtube.com/embed/2X_YXG1UFZc"
                title="GIKI Campus Tour" 
                allowFullScreen
                style={{ borderRadius: '12px', border: '1px solid var(--border)' }}
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section" style={{ background: 'var(--surface-2)' }}>
        <div className="container">
          <div className="section-head">
            <span className="eyebrow" style={{ color: 'var(--primary)' }}>Hear from GIKI</span>
            <h2>
              <span className="vertical-bar" style={{ background: 'var(--primary)' }}></span>
              Student & Alumni <span className="gradient-text" style={{ background: 'linear-gradient(90deg,var(--primary) 0%,var(--secondary) 100%)' }}>voices</span>
            </h2>
            <p>
              Our graduates and students build impact globally. Discover their stories.
            </p>
          </div>
          <div className="grid-3">
            {testimonialsLoading ? (
              Array.from({ length: 3 }).map((_v, idx) => (
                <div className="testimonial-card skeleton" key={idx} />
              ))
            ) : testimonialsError ? (
              <div style={{ color: 'var(--muted)', fontWeight: 500 }}>{testimonialsError}</div>
            ) : testimonials.length === 0 ? (
              <div style={{ color: 'var(--muted)', fontWeight: 500 }}>
                No testimonials yet.
              </div>
            ) : testimonials.map((test, idx) => (
              <div className="testimonial-card" key={test._id || idx} style={{ borderLeft: `5px solid var(--accent)` }}>
                <img
                  src={test.avatarUrl || `https://i.pravatar.cc/300?img=${Math.floor(Math.random()*60)+1}`}
                  alt={test.author || "Student avatar"}
                  width="64"
                  height="64"
                  style={{ borderRadius: '50%', marginBottom: '12px', objectFit: 'cover' }}
                />
                <p style={{ fontStyle: 'italic', color: 'var(--muted)' }}>{test.text || ''}</p>
                <span style={{ fontWeight: 600, color: 'var(--primary)' }}>{test.author || 'Student'}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Steps: How Admissions works */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow" style={{ color: 'var(--primary)' }}>Getting In</span>
            <h2>
              <span className="vertical-bar" style={{ background: 'var(--primary)' }}></span>
              Admissions made <span className="gradient-text" style={{ background: 'linear-gradient(90deg,var(--primary) 0%,var(--accent) 100%)' }}>simple</span>
            </h2>
            <p>Our admissions process is designed to welcome you, not to gatekeep your ambition.</p>
          </div>
          <div className="grid-3 admissions-steps-row">
            {steps.map((step, idx) => (
              <div className="step" key={idx}>
                <div className="step-num" style={{
                  background: idx === 1 ? 'var(--secondary)' : 'var(--primary)', color: 'var(--surface)', borderRadius: '12px'
                }}>
                  {idx + 1}
                </div>
                <div>
                  <h3 style={{ marginBottom: '8px' }}>{step.title}</h3>
                  <p style={{ color: 'var(--muted)' }}>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section" style={{ background: 'var(--surface-2)' }}>
        <div className="container">
          <div className="section-head">
            <span className="eyebrow" style={{ color: 'var(--primary)' }}>FAQ</span>
            <h2>
              <span className="vertical-bar" style={{ background: 'var(--primary)' }}></span>
              Frequently asked <span className="gradient-text" style={{ background: 'linear-gradient(90deg,var(--accent) 0%,var(--primary) 100%)'}}>questions</span>
            </h2>
            <p>Clear answers for your academic journey.</p>
          </div>
          <div className="grid-3 faq-grid">
            {faqs.map((f, idx) => (
              <div className="card faq-card" key={idx}>
                <h3 style={{ color: 'var(--primary)' }}>{f.q}</h3>
                <p style={{ color: 'var(--muted)' }}>{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section" style={{ background: 'linear-gradient(90deg,var(--primary) 10%, var(--accent) 80%)'}}>
        <div className="container">
          <div className="section-head">
            <h2 style={{ color: 'var(--surface)' }}>
              Ready to join <span className="gradient-text" style={{ background: 'linear-gradient(90deg,var(--secondary) 0%,var(--surface-2) 100%)' }}>GIKI?</span>
            </h2>
            <p style={{ color: 'var(--surface-2)' }}>Be part of an ambitious community making real impact in the world.</p>
          </div>
          <div style={{ textAlign: 'center', marginTop: '24px' }}>
            <a href="/admissions" className="btn btn-primary" style={{ fontWeight: 600, fontSize: '1.12rem' }}>Start Your Application</a>
            <a href="/about" className="btn btn-secondary" style={{ fontWeight: 500, marginLeft: '20px' }}>Discover Our Story</a>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;