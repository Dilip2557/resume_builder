import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, FileText, Layout, Wand2 } from 'lucide-react';

const LandingPage = () => {
  return (
    <div className="animate-fade-in" style={{ textAlign: 'center', marginTop: '4rem' }}>
      <h1 style={{ fontSize: '3rem', marginBottom: '1rem', background: 'linear-gradient(90deg, #58a6ff, #8957e5)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
        AI Resume & Portfolio Builder
      </h1>
      <p style={{ fontSize: '1.25rem', color: '#8b949e', marginBottom: '3rem', maxWidth: '600px', margin: '0 auto 3rem' }}>
        Create a stunning, professional resume and portfolio webpage in minutes using plain English and smart AI suggestions.
      </p>
      
      <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginBottom: '4rem' }}>
        <Link to="/build" className="btn btn-primary" style={{ padding: '16px 32px', fontSize: '1.1rem' }}>
          Get Started <ArrowRight size={20} />
        </Link>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem', textAlign: 'left' }}>
        <div className="glass-panel">
          <Wand2 size={32} color="var(--primary-color)" style={{ marginBottom: '1rem' }} />
          <h3 style={{ marginBottom: '0.5rem' }}>AI-Powered Suggestions</h3>
          <p style={{ color: '#8b949e' }}>Enhance your experience and skills descriptions with intelligent, professional phrasing.</p>
        </div>
        <div className="glass-panel">
          <Layout size={32} color="var(--accent-color)" style={{ marginBottom: '1rem' }} />
          <h3 style={{ marginBottom: '0.5rem' }}>Multiple Templates</h3>
          <p style={{ color: '#8b949e' }}>Choose from minimal, professional, and modern tech-style templates tailored for you.</p>
        </div>
        <div className="glass-panel">
          <FileText size={32} color="var(--secondary-color)" style={{ marginBottom: '1rem' }} />
          <h3 style={{ marginBottom: '0.5rem' }}>Instant PDF & Portfolio</h3>
          <p style={{ color: '#8b949e' }}>Download your resume as a pristine PDF or share your auto-generated portfolio link instantly.</p>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
