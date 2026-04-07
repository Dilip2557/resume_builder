import React from 'react';
import { ResumeData } from '../../types';

export default function TemplateModern({ data }: { data: ResumeData }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', fontFamily: 'system-ui, sans-serif', color: '#333', backgroundColor: '#f9fafb', maxWidth: '800px', margin: '0 auto', minHeight: '1056px', fontSize: '14px' }} id="resume-preview-document">
      {/* Left Sidebar */}
      <div style={{ backgroundColor: '#1e293b', color: '#f8fafc', padding: '30px 20px' }}>
        <h1 style={{ fontSize: '24px', margin: '0 0 20px 0', borderBottom: '2px solid #3b82f6', paddingBottom: '10px' }}>{data.personalInfo.fullName}</h1>
        
        <div style={{ marginBottom: '30px', fontSize: '13px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {data.personalInfo.address && <div>📍 {data.personalInfo.address}</div>}
          {data.personalInfo.email && <div>📧 {data.personalInfo.email}</div>}
          {data.personalInfo.phone && <div>📞 {data.personalInfo.phone}</div>}
          {data.personalInfo.linkedin && <div>🔗 {data.personalInfo.linkedin}</div>}
        </div>

        {data.skills.length > 0 && (
          <div style={{ marginBottom: '30px' }}>
            <h3 style={{ textTransform: 'uppercase', fontSize: '14px', borderBottom: '1px solid #475569', paddingBottom: '5px', marginBottom: '10px' }}>Skills</h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
              {data.skills.map((skill, i) => (
                <span key={i} style={{ backgroundColor: '#3b82f6', padding: '3px 8px', borderRadius: '4px', fontSize: '11px' }}>{skill}</span>
              ))}
            </div>
          </div>
        )}

        {data.education.length > 0 && (
          <div>
            <h3 style={{ textTransform: 'uppercase', fontSize: '14px', borderBottom: '1px solid #475569', paddingBottom: '5px', marginBottom: '10px' }}>Education</h3>
            {data.education.map(edu => (
              <div key={edu.id} style={{ marginBottom: '10px', fontSize: '13px' }}>
                <strong style={{ display: 'block' }}>{edu.degree}</strong>
                <span style={{ color: '#94a3b8' }}>{edu.school}</span>
                <div style={{ fontSize: '11px', color: '#64748b' }}>{edu.startDate} - {edu.endDate}</div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Main Content */}
      <div style={{ padding: '30px', boxSizing: 'border-box' }}>
        {data.personalInfo.summary && (
          <section style={{ marginBottom: '25px' }}>
            <h2 style={{ color: '#0f172a', borderBottom: '2px solid #e2e8f0', paddingBottom: '5px', marginBottom: '10px', fontSize: '18px', textTransform: 'uppercase' }}>Profile</h2>
            <p style={{ fontSize: '14px', lineHeight: '1.6', color: '#475569', whiteSpace: 'pre-line' }}>{data.personalInfo.summary}</p>
          </section>
        )}

        {data.experience.length > 0 && (
          <section style={{ marginBottom: '25px' }}>
            <h2 style={{ color: '#0f172a', borderBottom: '2px solid #e2e8f0', paddingBottom: '5px', marginBottom: '15px', fontSize: '18px', textTransform: 'uppercase' }}>Experience</h2>
            {data.experience.map(exp => (
              <div key={exp.id} style={{ marginBottom: '15px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <strong style={{ fontSize: '16px', color: '#1e293b' }}>{exp.role}</strong>
                  <span style={{ fontSize: '12px', color: '#64748b', fontWeight: 500 }}>{exp.startDate} - {exp.endDate}</span>
                </div>
                <div style={{ fontStyle: 'italic', fontSize: '14px', color: '#3b82f6', marginBottom: '5px' }}>{exp.company}</div>
                <p style={{ fontSize: '13px', lineHeight: '1.6', color: '#475569', whiteSpace: 'pre-line' }}>{exp.description}</p>
              </div>
            ))}
          </section>
        )}

        {data.projects.length > 0 && (
          <section>
            <h2 style={{ color: '#0f172a', borderBottom: '2px solid #e2e8f0', paddingBottom: '5px', marginBottom: '15px', fontSize: '18px', textTransform: 'uppercase' }}>Projects</h2>
            {data.projects.map(proj => (
              <div key={proj.id} style={{ marginBottom: '15px' }}>
                <strong style={{ fontSize: '15px', color: '#1e293b' }}>{proj.title}</strong>
                <div style={{ fontSize: '12px', color: '#3b82f6', marginBottom: '5px' }}>{proj.technologies.join(' • ')}</div>
                <p style={{ fontSize: '13px', lineHeight: '1.6', color: '#475569', whiteSpace: 'pre-line' }}>{proj.description}</p>
              </div>
            ))}
          </section>
        )}
      </div>
    </div>
  );
}
