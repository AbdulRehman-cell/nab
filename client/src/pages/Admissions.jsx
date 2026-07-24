import React, { useState, useEffect } from 'react';
import axios from 'axios';

const photoCampus = "https://live.staticflickr.com/7422/12369089904_166e8573d5_b.jpg";
const photoStudents = "https://live.staticflickr.com/7422/12369089904_166e8573d5_b.jpg";
// For this brief all photos use the same official campus image (per library), but styled/placed differently.

const faqList = [
  {
    q: "What are the application deadlines for Fall 2024?",
    a: "Applications close on June 15th, 2024 for undergraduate and July 10th, 2024 for graduate programs.",
  },
  {
    q: "What documents are required?",
    a: "You'll need academic transcripts, standardized test scores, proof of English proficiency, and a personal statement.",
  },
  {
    q: "Is there an entrance test?",
    a: "Yes. All undergraduate applicants must take the GIKI Admission Test. Graduate applicants may be asked for a GRE/GMAT or departmental assessment.",
  },
  {
    q: "Are scholarships available?",
    a: "Merit-based and need-based scholarships are available. See our Scholarships page for details.",
  },
  {
    q: "How will I know if I've been accepted?",
    a: "Admissions decisions are sent via email within 3 weeks of the deadline.",
  },
];

function Admissions() {
  const [faqs, setFaqs] = useState(faqList); // static for now
  const [applying, setApplying] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [form, setForm] = useState({
    name: '',
    email: '',
    program: '',
  });
  const [formTouched, setFormTouched] = useState({});
  const [programs, setPrograms] = useState(null); // null = not loaded, [] = empty
  const [loadingPrograms, setLoadingPrograms] = useState(true);
  const [programsError, setProgramsError] = useState('');

  useEffect(() => {
    let isMounted = true;
    setLoadingPrograms(true);
    axios.get('/api/programs')
      .then((res) => {
        if (isMounted) {
          setPrograms(res.data || []);
          setLoadingPrograms(false);
        }
      })
      .catch(() => {
        if (isMounted) {
          setProgramsError('Unable to load programs.');
          setLoadingPrograms(false);
        }
      });
    return () => { isMounted = false; };
  }, []);

  const handleFormChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
    setFormTouched({
      ...formTouched,
      [e.target.name]: true,
    });
    setSubmitError('');
  };

  function validateForm() {
    return (
      form.name.trim().length > 2 &&
      /^\S+@\S+\.\S+$/.test(form.email) &&
      form.program !== ''
    );
  }

  const handleApplySubmit = async (e) => {
    e.preventDefault();
    setSubmitSuccess(false);
    setSubmitError('');
    setFormTouched({
      name: true,
      email: true,
      program: true,
    });
    if (!validateForm()) {
      setSubmitError('Please fill in all fields correctly.');
      return;
    }
    setApplying(true);
    try {
      // For demo, send POST to /api/applications (not set up, but follows convention)
      await axios.post('/api/applications', {
        name: form.name,
        email: form.email,
        program: form.program,
      });
      setSubmitSuccess(true);
      setForm({ name: '', email: '', program: '' });
    } catch (err) {
      setSubmitError('Submission failed. Please try again later.');
    } finally {
      setApplying(false);
    }
  };

  return (
    <>
      {/* Compact Hero */}
      <section className="section admissions-hero" style={{ position: 'relative', paddingTop: '56px', paddingBottom: '56px', background: 'var(--surface-2)' }}>
        <img
          className="hero-bg"
          src={photoCampus}
          alt="Modern university campus aerial"
          width="1600"
          height="900"
          style={{ position: 'absolute', inset: 0, objectFit: 'cover', width: '100%', height: '100%', filter: 'brightness(0.92) grayscale(0.05)', zIndex: 0, opacity: 0.72 }}
        />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="section-head" style={{ display: 'flex', alignItems: 'center' }}>
            <div style={{ width: '8px', height: '48px', background: 'var(--primary)', borderRadius: '12px', marginRight: '24px', boxShadow: '0 1px 8px rgba(1,119,183,0.13)' }} />
            <div>
              <span className="eyebrow" style={{ color: 'var(--primary)', fontWeight: 600, letterSpacing: '.04em', fontSize: '1rem', marginBottom: '8px', display: 'inline-block' }}>Admissions</span>
              <h1 style={{ fontFamily: '"Archivo Black",sans-serif', fontWeight: 700, fontSize: 'clamp(2.7rem,7vw,4rem)', color: 'var(--text)', lineHeight: '1.07', marginBottom: '18px' }}>
                Your journey to <span className="gradient-text" style={{ background: 'linear-gradient(90deg,var(--secondary) 70%, var(--surface-2) 100%)', padding: '2px 8px', borderRadius: '8px', boxShadow: '0 2px 8px rgba(250,183,0,0.08)' }}>GIKI</span> starts here.
              </h1>
              <p className="hero-subtitle" style={{ fontSize: 'clamp(1.05rem,1.9vw,1.15rem)', color: 'var(--muted)', marginBottom: '0' }}>
                Apply to join a collaborative, innovative, and cosmopolitan campus — where ambition meets opportunity.
              </p>
            </div>
          </div>
        </div>
        {/* Geometric accent right */}
        <svg style={{
          position: 'absolute', right: 0, top: '10%', width: '140px', height: '220px', zIndex: 3,
        }} viewBox="0 0 140 220">
          <polygon points="0,0 140,0 140,220" fill="#fab700" opacity="0.19" />
          <circle cx="70" cy="80" r="44" fill="#32b679" opacity="0.08" />
        </svg>
      </section>

      {/* Section 1: Application CTA + Process Overview */}
      <section className="section" style={{ background: 'var(--surface)' }}>
        <div className="container">
          <div className="section-head" style={{ marginBottom: '40px', display: 'flex', alignItems: 'center' }}>
            <div style={{ width: '8px', height: '36px', background: 'var(--primary)', borderRadius: '12px', marginRight: '24px' }} />
            <h2 style={{
              fontFamily: '"Archivo Black",sans-serif',
              fontWeight: 700,
              fontSize: 'clamp(2.1rem,4vw,2.8rem)',
              color: 'var(--text)',
              lineHeight: '1.12',
            }}>
              Apply today — unlock your brightest future
            </h2>
          </div>
          <div className="grid-2" style={{ gap: '40px', alignItems: 'start' }}>
            {/* Apply mini-form */}
            <div>
              <div className="card" style={{
                boxShadow: '0 8px 32px rgba(1,119,183,0.10)',
                borderLeft: '8px solid var(--secondary)',
                padding: '32px',
                borderRadius: '20px',
                background: 'var(--surface)',
                maxWidth: '440px',
              }}>
                <form onSubmit={handleApplySubmit} autoComplete="off">
                  <div style={{ marginBottom: '26px' }}>
                    <label htmlFor="name" style={{ color: 'var(--text)', fontWeight: '500' }}>Full Name</label>
                    <input
                      className="input"
                      id="name"
                      name="name"
                      type="text"
                      value={form.name}
                      onChange={handleFormChange}
                      style={{
                        width: '100%', marginTop: '8px', padding: '12px 16px', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--surface-2)', fontSize: '1rem',
                      }}
                      autoFocus
                      required
                    />
                    {formTouched.name && form.name.trim().length < 3 &&
                      <div style={{ color: 'var(--accent)', fontSize: '.95rem', marginTop: '4px' }}>Name must be at least 3 characters.</div>
                    }
                  </div>
                  <div style={{ marginBottom: '26px' }}>
                    <label htmlFor="email" style={{ color: 'var(--text)', fontWeight: '500' }}>Email</label>
                    <input
                      className="input"
                      id="email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleFormChange}
                      style={{
                        width: '100%', marginTop: '8px', padding: '12px 16px', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--surface-2)', fontSize: '1rem',
                      }}
                      required
                    />
                    {formTouched.email && !(/^\S+@\S+\.\S+$/.test(form.email)) &&
                      <div style={{ color: 'var(--accent)', fontSize: '.95rem', marginTop: '4px' }}>Please enter a valid email address.</div>
                    }
                  </div>
                  <div style={{ marginBottom: '32px' }}>
                    <label htmlFor="program" style={{ color: 'var(--text)', fontWeight: '500' }}>Program of Interest</label>
                    <select
                      className="input"
                      id="program"
                      name="program"
                      value={form.program}
                      onChange={handleFormChange}
                      style={{
                        width: '100%', marginTop: '8px', padding: '12px 16px', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--surface-2)', fontSize: '1rem',
                      }}
                      required
                    >
                      <option value="">Select a program</option>
                      {loadingPrograms ? (
                        <option disabled>Loading programs…</option>
                      ) : (programs ?? []).map((p) =>
                        <option key={p._id || p.name} value={p.name}>{p.name}</option>
                      )}
                    </select>
                    {programsError &&
                      <div style={{ color: 'var(--accent)', fontSize: '.95rem', marginTop: '4px' }}>{programsError}</div>
                    }
                  </div>
                  <button
                    className="btn btn-primary"
                    type="submit"
                    disabled={applying || !validateForm()}
                    style={{ width: '100%', padding: '16px 0', fontSize: '1.1rem', borderRadius: '32px', marginTop: '8px' }}
                  >
                    {applying ? 'Submitting…' : 'Submit Interest'}
                  </button>
                  {submitError && (
                    <div style={{ color: 'var(--accent)', marginTop: '14px', fontSize: '1rem' }}>{submitError}</div>
                  )}
                  {submitSuccess && (
                    <div style={{ color: 'var(--primary)', marginTop: '14px', fontSize: '1rem' }}>
                      Thank you! We'll contact you soon regarding your application process.
                    </div>
                  )}
                </form>
              </div>
              <div style={{ marginTop: '24px', color: 'var(--muted)', fontSize: '1rem' }}>
                <strong>Ready to lead?</strong> Get personalized guidance from our admissions counselors.
              </div>
            </div>
            {/* Admission Steps animated */}
            <div>
              <div style={{ marginBottom: '28px', fontFamily: '"Archivo Black",sans-serif', fontWeight: 700, fontSize: '1.25rem', color: 'var(--primary)' }}>
                How to Apply: Step-by-step
              </div>
              <div>
                <div className="step" style={{ display: 'flex', alignItems: 'center', marginBottom: '24px' }}>
                  <div className="step-num" style={{
                    width: '48px', height: '48px', background: 'linear-gradient(90deg,var(--primary),var(--accent))',
                    color: '#fff', borderRadius: '32px', fontWeight: 700, fontSize: '1.4rem', display: 'flex', alignItems: 'center', justifyContent: 'center', marginRight: '18px', boxShadow: '0 2px 13px rgba(1,119,183,0.13)'
                  }}>1</div>
                  <div>
                    <strong style={{ color: 'var(--text)', fontWeight: 700 }}>Start online application</strong>
                    <div style={{ color: 'var(--muted)', fontSize: '1rem', marginTop: '2px' }}>
                      Register and select your program. Fill in your personal details and upload required documents.
                    </div>
                  </div>
                </div>
                <div className="step" style={{ display: 'flex', alignItems: 'center', marginBottom: '24px' }}>
                  <div className="step-num" style={{
                    width: '48px', height: '48px', background: 'linear-gradient(90deg,var(--accent),var(--secondary))',
                    color: '#fff', borderRadius: '32px', fontWeight: 700, fontSize: '1.4rem', display: 'flex', alignItems: 'center', justifyContent: 'center', marginRight: '18px', boxShadow: '0 2px 13px rgba(250,183,0,0.13)'
                  }}>2</div>
                  <div>
                    <strong style={{ color: 'var(--text)', fontWeight: 700 }}>Take the admissions test</strong>
                    <div style={{ color: 'var(--muted)', fontSize: '1rem', marginTop: '2px' }}>
                      Attend scheduled test (on campus/online). Results are released within 10 days.
                    </div>
                  </div>
                </div>
                <div className="step" style={{ display: 'flex', alignItems: 'center', marginBottom: '24px' }}>
                  <div className="step-num" style={{
                    width: '48px', height: '48px', background: 'linear-gradient(90deg,var(--secondary),var(--primary))',
                    color: '#fff', borderRadius: '32px', fontWeight: 700, fontSize: '1.4rem', display: 'flex', alignItems: 'center', justifyContent: 'center', marginRight: '18px', boxShadow: '0 2px 13px rgba(1,119,183,0.13)'
                  }}>3</div>
                  <div>
                    <strong style={{ color: 'var(--text)', fontWeight: 700 }}>Receive your offer</strong>
                    <div style={{ color: 'var(--muted)', fontSize: '1rem', marginTop: '2px' }}>
                      Get notified with your result and next steps. Secure your seat by confirming enrollment.
                    </div>
                  </div>
                </div>
              </div>
              <div className="stats" style={{ display: 'flex', gap: '32px', marginTop: '28px' }}>
                <div style={{ flex: '1' }}>
                  <div className="stat-value" style={{ fontSize: '2.1rem', fontWeight: 700, color: 'var(--accent)' }}>87%</div>
                  <div className="stat-label" style={{ color: 'var(--muted)', fontSize: '1rem' }}>Applicants admitted last year</div>
                </div>
                <div style={{ flex: '1' }}>
                  <div className="stat-value" style={{ fontSize: '2.1rem', fontWeight: 700, color: 'var(--primary)' }}>46</div>
                  <div className="stat-label" style={{ color: 'var(--muted)', fontSize: '1rem' }}>Programs offered</div>
                </div>
                <div style={{ flex: '1' }}>
                  <div className="stat-value" style={{ fontSize: '2.1rem', fontWeight: 700, color: 'var(--secondary)' }}>1400+</div>
                  <div className="stat-label" style={{ color: 'var(--muted)', fontSize: '1rem' }}>New students annually</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Requirements, Deadlines, Media/Rich Info */}
      <section className="section" style={{ background: 'var(--surface-2)' }}>
        <div className="container">
          <div className="section-head" style={{ marginBottom: '40px', display: 'flex', alignItems: 'center' }}>
            <div style={{ width: '8px', height: '36px', background: 'var(--primary)', borderRadius: '12px', marginRight: '24px' }} />
            <h2 style={{
              fontFamily: '"Archivo Black",sans-serif',
              fontWeight: 700,
              fontSize: 'clamp(2.1rem,4vw,2.8rem)',
              color: 'var(--text)',
              lineHeight: '1.12',
            }}>
              Requirements & Key Deadlines
            </h2>
          </div>
          <div className="grid-2" style={{ alignItems: 'stretch', gap: '40px' }}>
            <div>
              <div className="feature-card" style={{
                borderLeft: '6px solid var(--primary)', background: 'var(--surface)', borderRadius: '18px', padding: '32px', marginBottom: '24px', boxShadow: '0 5px 24px rgba(1,119,183,0.08)'
              }}>
                <div className="feature-icon" style={{
                  width: '54px', height: '54px', background: 'var(--accent)', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '18px', boxShadow: '0 1px 7px rgba(50,182,121,0.09)'
                }}>
                  <svg width="36" height="36" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="36" height="36" rx="10" fill="#fff"/><path d="M12 18h12M12 22h8M12 14h12" stroke="#32b679" strokeWidth="2" strokeLinecap="round" /></svg>
                </div>
                <div style={{ fontWeight: 700, fontSize: '1.35rem', color: 'var(--text)', marginBottom: '10px' }}>Undergraduate Applicants</div>
                <ul style={{ color: 'var(--muted)', fontSize: '1rem', margin: 0, paddingLeft: '18px' }}>
                  <li>Secondary school completion with minimum 70% marks.</li>
                  <li>GIKI Admissions Test (mandatory).</li>
                  <li>English proficiency (IELTS/TOEFL or equivalent).</li>
                  <li>Personal statement and references.</li>
                </ul>
              </div>
              <div className="feature-card" style={{
                borderLeft: '6px solid var(--accent)', background: 'var(--surface)', borderRadius: '18px', padding: '32px', marginBottom: '24px', boxShadow: '0 5px 24px rgba(50,182,121,0.08)'
              }}>
                <div className="feature-icon" style={{
                  width: '54px', height: '54px', background: 'var(--secondary)', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '18px', boxShadow: '0 1px 7px rgba(250,183,0,0.09)'
                }}>
                  <svg width="36" height="36" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="36" height="36" rx="10" fill="#fff"/><path d="M18 12v12M12 18h12" stroke="#fab700" strokeWidth="2" strokeLinecap="round" /></svg>
                </div>
                <div style={{ fontWeight: 700, fontSize: '1.35rem', color: 'var(--text)', marginBottom: '10px' }}>Graduate Applicants</div>
                <ul style={{ color: 'var(--muted)', fontSize: '1rem', margin: 0, paddingLeft: '18px' }}>
                  <li>Bachelor’s degree in relevant field.</li>
                  <li>Departmental assessment or GRE/GMAT.</li>
                  <li>Research proposal (PhD).</li>
                  <li>English proficiency (IELTS/TOEFL or equivalent).</li>
                </ul>
              </div>
            </div>
            <div>
              <div className="card" style={{
                background: 'var(--surface)',
                borderRadius: '18px',
                boxShadow: '0 8px 32px rgba(1,119,183,0.09)',
                padding: '32px',
                marginBottom: '24px',
                borderLeft: '8px solid var(--primary)',
              }}>
                <div style={{ fontWeight: 700, color: 'var(--primary)', fontSize: '1.2rem', marginBottom: '14px' }}>Deadlines</div>
                <ul style={{ color: 'var(--text)', fontSize: '1rem', margin: 0, paddingLeft: '18px' }}>
                  <li>
                    <strong>Undergraduate:</strong> Applications close <span className="badge" style={{ background: 'var(--accent)', color: '#fff', marginLeft: '8px', padding: '2px 10px', borderRadius: '8px', fontSize: '0.95em' }}>June 15, 2024</span>
                  </li>
                  <li>
                    <strong>Graduate:</strong> Applications close <span className="badge" style={{ background: 'var(--primary)', color: '#fff', marginLeft: '8px', padding: '2px 10px', borderRadius: '8px', fontSize: '0.95em' }}>July 10, 2024</span>
                  </li>
                  <li>
                    <strong>Scholarships:</strong> Announced August 2024.
                  </li>
                </ul>
                <div style={{ marginTop: '18px', color: 'var(--muted)', fontSize: '1rem' }}>
                  Late applications may not be considered; plan ahead and submit early!
                </div>
              </div>
              <img
                src={photoStudents}
                alt="Diverse students at GIKI campus"
                width="700"
                height="470"
                style={{
                  borderRadius: '18px', objectFit: 'cover', width: '100%', maxWidth: '440px', boxShadow: '0 7px 28px rgba(99,113,136,0.09)', border: '1px solid var(--border)', marginTop: '12px'
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: FAQ + Video embed */}
      <section className="section" style={{ background: 'var(--surface)' }}>
        <div className="container">
          <div className="section-head" style={{ marginBottom: '40px', display: 'flex', alignItems: 'center' }}>
            <div style={{ width: '8px', height: '36px', background: 'var(--primary)', borderRadius: '12px', marginRight: '24px' }} />
            <h2 style={{
              fontFamily: '"Archivo Black",sans-serif',
              fontWeight: 700,
              fontSize: 'clamp(2.1rem,4vw,2.8rem)',
              color: 'var(--text)',
              lineHeight: '1.12',
            }}>
              Frequently Asked Questions
            </h2>
          </div>
          <div className="grid-2" style={{ gap: '40px' }}>
            {/* FAQ Accordion */}
            <div>
              <div style={{ marginBottom: '32px' }}>
                {faqs.map((faq, idx) => (
                  <details key={idx} style={{
                    marginBottom: '16px',
                    borderRadius: '14px',
                    background: 'var(--surface-2)',
                    boxShadow: '0 3px 18px rgba(99,113,136,0.07)',
                    padding: '18px 24px',
                    borderLeft: '8px solid var(--primary)',
                  }}>
                    <summary style={{
                      fontWeight: 700, fontSize: '1.15rem', color: 'var(--text)', cursor: 'pointer', outline: 'none'
                    }}>{faq.q}</summary>
                    <div style={{ color: 'var(--muted)', fontSize: '1rem', marginTop: '8px' }}>
                      {faq.a}
                    </div>
                  </details>
                ))}
              </div>
              <div style={{ color: 'var(--muted)', fontSize: '1rem', fontStyle: 'italic' }}>
                Still have a question? Contact admissions@giki.edu or talk to our advisors live.
              </div>
            </div>
            {/* Video Embed */}
            <div>
              <div style={{
                borderRadius: '18px', boxShadow: '0 7px 28px rgba(1,119,183,0.09)', overflow: 'hidden', marginBottom: '18px'
              }} className="video-embed">
                {/* Replace VIDEO_ID with relevant academic campus video */}
                <iframe
                  width="100%"
                  height="300"
                  src="https://www.youtube.com/embed/av47TbVv0ZY"
                  title="GIKI campus introduction"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  style={{ width: '100%', minHeight: '300px', border: 'none', display: 'block' }}
                />
              </div>
              <div style={{ color: 'var(--muted)', fontSize: '1rem' }}>
                <strong>Discover life at GIKI:</strong> Modern campus, vibrant research, worldwide alumni.
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Admissions;