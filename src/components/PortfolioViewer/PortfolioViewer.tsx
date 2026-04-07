import React from 'react';
import { ResumeData } from '../../types';
import { Mail, MapPin, ExternalLink, Code, Briefcase } from 'lucide-react';

export default function PortfolioViewer({ data }: { data: ResumeData }) {
  return (
    <div style={{ fontFamily: 'var(--font-sans)', color: 'var(--text-color)', backgroundColor: 'var(--bg-color)' }}>
      {/* Hero Section */}
      <section style={{ padding: '6rem 2rem', textAlign: 'center', borderBottom: '1px solid var(--border-color)', background: 'radial-gradient(circle at top, #161b22, #0d1117)' }}>
        <h1 style={{ fontSize: '3.5rem', marginBottom: '1rem', color: '#fff', fontWeight: 700 }}>{data.personalInfo.fullName || 'Your Name'}</h1>
        <p style={{ fontSize: '1.5rem', color: 'var(--primary-color)', marginBottom: '2rem' }}>
          {data.experience[0]?.role || 'Professional Role'}
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', color: '#8b949e', flexWrap: 'wrap' }}>
          {data.personalInfo.email && <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}><Mail size={18} /> {data.personalInfo.email}</span>}
          {data.personalInfo.address && <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}><MapPin size={18} /> {data.personalInfo.address}</span>}
          {data.personalInfo.github && <a href={data.personalInfo.github} target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '5px', color: 'inherit' }}><Code size={18} /> GitHub</a>}
          {data.personalInfo.linkedin && <a href={data.personalInfo.linkedin} target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '5px', color: 'inherit' }}><Briefcase size={18} /> LinkedIn</a>}
        </div>
      </section>

      {/* About */}
      {data.personalInfo.summary && (
        <section style={{ padding: '4rem 2rem', maxWidth: '800px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '2rem', marginBottom: '2rem', color: '#fff', textAlign: 'center' }}>About Me</h2>
          <p style={{ fontSize: '1.1rem', lineHeight: '1.8', color: '#c9d1d9', textAlign: 'center' }}>{data.personalInfo.summary}</p>
        </section>
      )}

      {/* Projects Grid */}
      {data.projects.length > 0 && (
        <section style={{ padding: '4rem 2rem', backgroundColor: 'var(--surface-color)' }}>
          <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
            <h2 style={{ fontSize: '2rem', marginBottom: '3rem', color: '#fff', textAlign: 'center' }}>Featured Projects</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
              {data.projects.map(proj => (
                <div key={proj.id} className="glass-panel" style={{ padding: '2rem' }}>
                  <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: '#fff' }}>{proj.title}</h3>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '1rem' }}>
                    {proj.technologies.map((tech, i) => (
                      <span key={i} style={{ backgroundColor: 'rgba(88, 166, 255, 0.1)', color: 'var(--primary-color)', padding: '4px 10px', borderRadius: '12px', fontSize: '0.9rem' }}>{tech}</span>
                    ))}
                  </div>
                  <p style={{ color: '#8b949e', marginBottom: '1.5rem', lineHeight: '1.6' }}>{proj.description}</p>
                  {proj.link && (
                    <a href={proj.link} target="_blank" rel="noreferrer" className="btn btn-secondary" style={{ width: '100%' }}>
                      View Project <ExternalLink size={16} />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Experience Timeline */}
      {data.experience.length > 0 && (
        <section style={{ padding: '4rem 2rem', maxWidth: '800px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '2rem', marginBottom: '3rem', color: '#fff', textAlign: 'center' }}>Experience</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {data.experience.map(exp => (
              <div key={exp.id} style={{ display: 'flex', gap: '2rem', paddingBottom: '2rem', borderBottom: '1px solid var(--border-color)' }}>
                <div style={{ flex: '0 0 150px', color: '#8b949e', fontSize: '0.95rem' }}>{exp.startDate} - {exp.endDate}</div>
                <div>
                  <h3 style={{ fontSize: '1.25rem', color: '#fff', marginBottom: '0.25rem' }}>{exp.role}</h3>
                  <h4 style={{ color: 'var(--primary-color)', marginBottom: '1rem', fontWeight: 'normal' }}>{exp.company}</h4>
                  <p style={{ color: '#c9d1d9', lineHeight: '1.6', whiteSpace: 'pre-line' }}>{exp.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
