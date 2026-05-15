import React, { useState, useEffect } from 'react';
import { 
  Brain, 
  Mail, 
  MessageSquare, 
  Users, 
  TrendingUp, 
  Mountain, 
  Target, 
  Heart,
  ChevronRight,
  Globe,
  Lock,
  ArrowRight,
  Activity,
  Zap,
  Eye,
  BookOpen,
  Mic,
  Shield,
  Fingerprint,
  Plus,
  Trash2,
  Lock as LockIcon
} from 'lucide-react';

const LinkedinIcon = ({ size = 24, color = "currentColor" }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke={color} 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

import Reveal from './components/Reveal';
import conceptHead from './assets/concept_head.png';
import mountainImg from './assets/mountain.png';
import teamImg from './assets/team.png';
import exhaustedImg from './assets/exhausted.png';
import blurredImg from './assets/blurred_office.png';
import heroVisual from './assets/hero_visual.png';
import './App.css';

function App() {
  const [showStatus, setShowStatus] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [adminPassword, setAdminPassword] = useState("");
  const [notes, setNotes] = useState(() => {
    const savedNotes = localStorage.getItem('unsaid_notes');
    return savedNotes ? JSON.parse(savedNotes) : [];
  });
  const [newNote, setNewNote] = useState("");

  useEffect(() => {
    localStorage.setItem('unsaid_notes', JSON.stringify(notes));
  }, [notes]);

  const handleAdminLogin = (e) => {
    e.preventDefault();
    if (adminPassword === "Divyanshi@5268") {
      setIsAdmin(true);
      setShowAdminLogin(false);
      setAdminPassword("");
    } else {
      alert("Incorrect password.");
    }
  };

  const toggleAdmin = (e) => {
    e.preventDefault();
    if (isAdmin) {
      setIsAdmin(false);
    } else {
      setShowAdminLogin(true);
    }
  };

  const addNote = (e) => {
    e.preventDefault();
    if (!newNote.trim()) return;
    const note = {
      id: Date.now(),
      text: newNote,
      date: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
      author: 'Researcher'
    };
    setNotes([note, ...notes]);
    setNewNote("");
  };

  const deleteNote = (id) => {
    setNotes(notes.filter(n => n.id !== id));
  };

  return (
    <div className="app">
      <nav className="nav container">
        <div className="logo">
          <Brain color="var(--accent-teal)" size={32} />
          <span>UNSAID</span>
        </div>
        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#research">Research</a></li>
          <li><a href="#journey" onClick={() => setShowStatus(true)}>Journey</a></li>
          <li><a href="#lab">Lab Notebook</a></li>
          <li><a href="#collaborate">Collaborate</a></li>
        </ul>
        <div style={{display: 'flex', alignItems: 'center', gap: '1rem'}}>
          <button 
            className={`admin-toggle ${isAdmin ? 'active' : ''}`}
            onClick={toggleAdmin}
            title="Toggle Admin Mode"
          >
            {isAdmin ? <LockIcon size={16} /> : <Eye size={16} />}
          </button>
          <button className="btn btn-primary">Join Us</button>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="hero-section" id="home">
        <div className="container">
          <div className="hero-grid">
            <Reveal>
              <h1 className="hero-title">
                What people <span className="title-highlight">hide</span><br />
                matters more than<br /> what they say.
              </h1>
              <p className="hero-subtitle">
                Silence is data too. Behind professional language, there are human emotions. 
                We build AI to understand human strain, not just process language.
              </p>
              <div className="cta-group" style={{gap: '1.5rem', marginTop: '3rem'}}>
                <a href="#journey" className="btn btn-primary" onClick={() => setShowStatus(true)}>Follow our Journey</a>
                <a href="#collaborate" className="btn btn-secondary">Collaborate</a>
              </div>
            </Reveal>
            <Reveal className="hero-visual-container">
              <img src={heroVisual} alt="Neural Connections" className="hero-visual-img" />
              <div className="hero-glow"></div>
            </Reveal>
          </div>
        </div>
      </header>

      {/* Why This Matters */}
      <section className="matters-emotional container">
        <Reveal className="section-header" style={{textAlign: 'center', marginBottom: '4rem'}}>
          <h2 style={{fontSize: '3.5rem'}}>Why This Matters</h2>
          <p>The silent crisis of organizational health.</p>
        </Reveal>
        <div className="matters-professional-grid">
          {[
            { t: 'Hidden Burnout', d: 'Burnout often looks like professionalism.', icon: <Heart /> },
            { t: 'Fragile Stability', d: 'Silence is frequently mistaken for stability.', icon: <Shield /> },
            { t: 'Skewed Metrics', d: 'Organizations measure productivity, not emotional strain.', icon: <Target /> },
            { t: 'Delayed Intervention', d: 'By the time people ask for help, it may already be too late.', icon: <Activity />, highlight: true }
          ].map((item, i) => (
            <Reveal key={i} className={`matter-card ${item.highlight ? 'highlight' : ''}`}>
              <div className="matter-icon">{item.icon}</div>
              <p>{item.d}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Signals We Study */}
      <section className="signals-section container" id="research">
        <Reveal className="section-header" style={{textAlign: 'left', marginBottom: '4rem'}}>
          <h2 style={{fontSize: '3.5rem'}}>Signals We Study</h2>
          <p>Moving beyond basic sentiment into advanced organizational linguistics.</p>
        </Reveal>
        <div className="signals-grid">
          {[
            { t: 'Emotional Flattening', d: 'Reduced variation in linguistic intensity.', icon: <Zap /> },
            { t: 'Delayed Communication', d: 'Increasing latency in collaborative response.', icon: <Activity /> },
            { t: 'Passive Distress', d: 'Subtle markers of disengagement in neutral text.', icon: <Eye /> },
            { t: 'Cognitive Overload', d: 'Shifts in linguistic complexity and error rates.', icon: <Brain /> },
            { t: 'Meeting Fatigue', d: 'Declining participation patterns in digital spaces.', icon: <Mic /> },
            { t: 'Burnout Linguistics', d: 'Specific pronoun shifts and uncertainty markers.', icon: <Globe /> },
            { t: 'Sentiment Drift', d: 'Long-term decay in organizational alignment.', icon: <TrendingUp /> },
            { t: 'Suppressed Escalation', d: 'Detection of masking in critical reporting.', icon: <Shield /> }
          ].map((signal, i) => (
            <Reveal key={i} className="signal-card">
              <div className="signal-icon">{signal.icon}</div>
              <h3>{signal.t}</h3>
              <p>{signal.d}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* From Words to Wellness */}
      <section className="wellness-section container">
        <Reveal className="info-card wellness-card">
          <h2>From Words to Wellness</h2>
          <p>Our AI model analyzes communication patterns to detect hidden distress signals.</p>
          
          <div className="wellness-pipeline">
            <div className="pipeline-column">
              <div className="pipeline-node"><Mail size={16} /> Emails</div>
              <div className="pipeline-node"><MessageSquare size={16} /> Chats</div>
              <div className="pipeline-node"><Users size={16} /> Meetings</div>
            </div>
            
            <div className="pipeline-center">
              <div className="brain-glow">
                <Brain color="var(--accent-teal)" size={48} />
              </div>
              <div className="pulse-ring"></div>
            </div>
            
            <div className="pipeline-column">
              <div className="pipeline-node"><Globe size={16} /> Language</div>
              <div className="pipeline-node"><TrendingUp size={16} /> Sentiment</div>
              <div className="pipeline-node"><Activity size={16} /> Stress</div>
            </div>
          </div>
          
          <div className="actionable-banner">
            <h4 style={{color: 'var(--accent-teal)'}}>Actionable Insights</h4>
            <p style={{fontSize: '0.9rem', marginTop: '0.5rem'}}>Turning silent signals into proactive care.</p>
          </div>
        </Reveal>
      </section>

      {/* Research Principles */}
      <section className="principles-section">
        <div className="container">
          <Reveal className="section-header">
            <h2 style={{fontSize: '3rem'}}>Built With Principles</h2>
            <p>Research built on trust, transparency, and human-centric design.</p>
          </Reveal>
          <div className="principles-grid">
            {[
              { t: 'Privacy-First Research', d: 'Data is anonymized at the source.', icon: <Lock /> },
              { t: 'Human-Centered AI', d: 'Designed to support, not replace, humans.', icon: <Users /> },
              { t: 'Ethical Analysis', d: 'Strict protocols on emotional data usage.', icon: <Fingerprint /> },
              { t: 'Assistive, Not Diagnostic', d: 'Identifying patterns, not clinical labels.', icon: <Heart /> },
              { t: 'Transparency Over Surveillance', d: 'Auditable systems for employee agency.', icon: <Eye /> }
            ].map((p, i) => (
              <Reveal key={i} className="principle-item">
                <div className="principle-icon">{p.icon}</div>
                <div>
                  <h4>{p.t}</h4>
                  <p>{p.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Research Journey */}
      <section className="journey-section" id="journey">
        <div className="container">
          <Reveal className="section-header" style={{textAlign: 'left', margin: '0 0 4rem'}}>
            <h2 style={{fontSize: '3.5rem'}}>Our Research Journey</h2>
            <p>A transparent and open journey to build emotionally intelligent organizations.</p>
          </Reveal>
          
          <div className="journey-grid">
            <div className="journey-steps">
              {[
                { t: 'Problem Exploration', d: 'Understanding the silent crisis of workplace distress.', current: true },
                { t: 'Research & Data', d: 'Collecting, processing and analyzing communication data.' },
                { t: 'Model Development', d: 'Building AI models to detect latent emotional patterns.' },
                { t: 'Validation', d: 'Comparing AI insights with clinical and psychological metrics.' },
                { t: 'Real World Impact', d: 'Turning insights into tools that help people and teams.' }
              ].map((step, i) => (
                <Reveal key={i} className={`step-item ${step.current && showStatus ? 'current-step' : ''}`}>
                  <div className="step-number">
                    {i + 1}
                  </div>
                  <div>
                    <div style={{display: 'flex', alignItems: 'center', gap: '1rem'}}>
                      <h4>{step.t}</h4>
                      {(step.current && showStatus) && <span className="status-badge">Currently Here</span>}
                    </div>
                    <p style={{fontSize: '0.9rem', color: 'var(--text-muted)'}}>{step.d}</p>
                  </div>
                </Reveal>
              ))}
            </div>
            <Reveal>
              <img src={mountainImg} alt="Mountain Journey" className="mountain-img" />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Lab Notebook / Comments */}
      <section className="lab-section container" id="lab">
        <Reveal className="section-header" style={{textAlign: 'left'}}>
          <h2 style={{fontSize: '3rem'}}>Lab Notebook</h2>
          <p>Collaborative research notes and community insights.</p>
        </Reveal>
        
        <div className="lab-terminal">
          <Reveal className="terminal-input">
            <form onSubmit={addNote}>
              <div className="input-header">
                <BookOpen size={16} />
                <span>New Research Entry</span>
              </div>
              <textarea 
                placeholder="Observation, insight, or research query..."
                value={newNote}
                onChange={(e) => setNewNote(e.target.value)}
              />
              <div className="input-footer">
                <span className="char-count">{newNote.length} characters</span>
                <button type="submit" className="btn btn-primary">
                  <Plus size={18} /> Commit Note
                </button>
              </div>
            </form>
          </Reveal>

          <div className="notes-list">
            {notes.length === 0 ? (
              <p className="no-notes">No research notes yet. Be the first to contribute.</p>
            ) : (
              notes.map((note) => (
                <Reveal key={note.id} className="note-card">
                  <div className="note-header">
                    <span className="note-date">{note.date}</span>
                    {isAdmin && (
                      <button onClick={() => deleteNote(note.id)} className="delete-btn">
                        <Trash2 size={16} />
                      </button>
                    )}
                  </div>
                  <p className="note-text">{note.text}</p>
                  <div className="note-footer">
                    <span className="author-tag">@{note.author}</span>
                  </div>
                </Reveal>
              ))
            )}
          </div>
        </div>
      </section>

      {/* Collaborate Section */}
      <section className="collaborate-section container" id="collaborate">
        <div className="collab-grid">
          <Reveal>
            <h2 style={{fontSize: '3rem', marginBottom: '2rem'}}>We're Looking For</h2>
            <div className="roles-grid">
              {[
                'NLP Researchers', 'Psychologists', 'Data Scientists', 'HR Researchers',
                'Frontend Developers', 'Ethical AI Thinkers', 'Org Behavior Experts'
              ].map((role, i) => (
                <div key={i} className="role-tag">{role}</div>
              ))}
            </div>
          </Reveal>
          <Reveal className="collab-cta">
            <h2 style={{fontSize: '2.5rem', marginBottom: '1.5rem'}}>Join the Mission</h2>
            <p style={{color: 'var(--text-muted)', marginBottom: '2rem'}}>
              DM me on LinkedIn to collaborate or drop an email at <strong>kamya25mehra@gmail.com</strong>
            </p>
            <a href="https://www.linkedin.com/in/kamya-mehra/" target="_blank" className="btn btn-primary">
              <LinkedinIcon size={18} /> Collaborate on LinkedIn
            </a>
          </Reveal>
        </div>
      </section>

      {/* Final Quote */}
      <section className="final-quote container">
        <Reveal>
          <img src={blurredImg} alt="Blurred Office" className="blurred-img" />
          <div className="quote-overlay">
            <blockquote>"AI should not just process language. It should understand human strain."</blockquote>
          </div>
        </Reveal>
      </section>

      <footer className="footer container">
        <div style={{marginBottom: '1rem'}}>
          <Brain color="var(--accent-teal)" size={24} style={{display: 'inline-block'}} />
        </div>
        <p>&copy; 2026 Kamya Mehra. All Rights Reserved.</p>
        <p style={{fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.5rem'}}>Let's create a future where no signal of distress goes unheard.</p>
      </footer>

      {/* Admin Login Modal */}
      {showAdminLogin && (
        <div className="modal-overlay">
          <Reveal className="modal-content">
            <div className="modal-header">
              <h3>Admin Authorization</h3>
              <button onClick={() => setShowAdminLogin(false)} className="close-modal">&times;</button>
            </div>
            <form onSubmit={handleAdminLogin}>
              <p>Please enter your credentials to access research administration.</p>
              <input 
                type="password" 
                placeholder="Enter Password" 
                value={adminPassword}
                onChange={(e) => setAdminPassword(e.target.value)}
                autoFocus
              />
              <div className="modal-actions">
                <button type="button" className="btn btn-secondary" onClick={() => setShowAdminLogin(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Verify</button>
              </div>
            </form>
          </Reveal>
        </div>
      )}
    </div>
  );
}

export default App;
