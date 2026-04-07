import React from 'react';
import { ResumeData } from '../../types';

export default function TemplateMinimal({ data }: { data: ResumeData }) {
  return (
    <div style={{ fontFamily: 'var(--font-sans)', color: '#000', backgroundColor: '#fff', padding: '40px', maxWidth: '800px', margin: '0 auto', boxSizing: 'border-box' }} id="resume-preview-document">
      {/* Header */}
      <header style={{ textAlign: 'center', marginBottom: '20px', borderBottom: '2px solid #000', paddingBottom: '10px' }}>
        <h1 style={{ margin: '0 0 5px 0', fontSize: '28px', textTransform: 'uppercase', letterSpacing: '1px' }}>{data.personalInfo.fullName}</h1>
        <div style={{ fontSize: '14px', color: '#333' }}>
          {data.personalInfo.email} • {data.personalInfo.phone} • {data.personalInfo.address}
          {data.personalInfo.linkedin && ` • ${data.personalInfo.linkedin}`}
          {data.personalInfo.github && ` • ${data.personalInfo.github}`}
        </div>
      </header>

      {/* Summary */}
      {data.personalInfo.summary && (
        <section style={{ marginBottom: '20px' }}>
          <h2 style={{ fontSize: '18px', textTransform: 'uppercase', marginBottom: '10px' }}>Professional Summary</h2>
          <p style={{ fontSize: '14px', lineHeight: '1.5', whiteSpace: 'pre-line' }}>{data.personalInfo.summary}</p>
        </section>
      )}

      {/* Experience */}
      {data.experience.length > 0 && (
        <section style={{ marginBottom: '20px' }}>
          <h2 style={{ fontSize: '18px', textTransform: 'uppercase', marginBottom: '10px', borderBottom: '1px solid #ccc', paddingBottom: '5px' }}>Experience</h2>
          {data.experience.map(exp => (
            <div key={exp.id} style={{ marginBottom: '15px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold' }}>
                <span>{exp.role}</span>
                <span>{exp.startDate} - {exp.endDate}</span>
              </div>
              <div style={{ fontStyle: 'italic', marginBottom: '5px' }}>{exp.company}</div>
              <p style={{ fontSize: '14px', lineHeight: '1.5', whiteSpace: 'pre-line' }}>{exp.description}</p>
            </div>
          ))}
        </section>
      )}

      {/* Projects */}
      {data.projects.length > 0 && (
        <section style={{ marginBottom: '20px' }}>
          <h2 style={{ fontSize: '18px', textTransform: 'uppercase', marginBottom: '10px', borderBottom: '1px solid #ccc', paddingBottom: '5px' }}>Projects</h2>
          {data.projects.map(proj => (
            <div key={proj.id} style={{ marginBottom: '15px' }}>
              <div style={{ fontWeight: 'bold' }}>
                {proj.title} {proj.link && <a href={proj.link} style={{ fontSize: '12px', fontWeight: 'normal', color: '#0066cc', marginLeft: '5px' }}>[Link]</a>}
              </div>
              {proj.technologies.length > 0 && (
                <div style={{ fontSize: '13px', fontStyle: 'italic', color: '#555', marginBottom: '5px' }}>{proj.technologies.join(', ')}</div>
              )}
              <p style={{ fontSize: '14px', lineHeight: '1.5', whiteSpace: 'pre-line' }}>{proj.description}</p>
            </div>
          ))}
        </section>
      )}

      {/* Education */}
      {data.education.length > 0 && (
        <section style={{ marginBottom: '20px' }}>
          <h2 style={{ fontSize: '18px', textTransform: 'uppercase', marginBottom: '10px', borderBottom: '1px solid #ccc', paddingBottom: '5px' }}>Education</h2>
          {data.education.map(edu => (
            <div key={edu.id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
              <div>
                <div style={{ fontWeight: 'bold' }}>{edu.degree}</div>
                <div>{edu.school} {edu.description && `— ${edu.description}`}</div>
              </div>
              <div style={{ fontStyle: 'italic', fontSize: '14px' }}>{edu.startDate} - {edu.endDate}</div>
            </div>
          ))}
        </section>
      )}

      {/* Skills & Certs */}
      {(data.skills.length > 0 || data.certifications.length > 0) && (
        <section style={{ marginBottom: '20px' }}>
          <h2 style={{ fontSize: '18px', textTransform: 'uppercase', marginBottom: '10px', borderBottom: '1px solid #ccc', paddingBottom: '5px' }}>Skills & Certifications</h2>
          {data.skills.length > 0 && <div style={{ marginBottom: '10px', fontSize: '14px' }}><strong>Skills:</strong> {data.skills.join(', ')}</div>}
          {data.certifications.length > 0 && (
            <div style={{ fontSize: '14px' }}>
              <strong>Certifications:</strong> {data.certifications.map(c => `${c.title} (${c.issuer})`).join(', ')}
            </div>
          )}
        </section>
      )}

      {/* Achievements */}
      {data.achievements.length > 0 && (
        <section>
          <h2 style={{ fontSize: '18px', textTransform: 'uppercase', marginBottom: '10px', borderBottom: '1px solid #ccc', paddingBottom: '5px' }}>Achievements</h2>
          <ul style={{ margin: 0, paddingLeft: '20px', fontSize: '14px' }}>
            {data.achievements.map((ach, i) => (
              <li key={i} style={{ marginBottom: '5px' }}>{ach}</li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
