import React, { useState } from 'react';
import { useResume } from '../context/ResumeContext';
import { useNavigate } from 'react-router-dom';
import { enhanceTextWithAI } from '../utils/aiSuggestions';
import { Wand2, ChevronRight, ChevronLeft, Plus, Trash2 } from 'lucide-react';

const STEPS = ['Personal Info', 'Education', 'Experience', 'Projects', 'Skills & Certs'];

const AIAssistBtn = ({ text, context, onApply }: { text: string, context: 'experience' | 'summary' | 'project', onApply: (t: string) => void }) => {
  const [isEnhancing, setIsEnhancing] = useState(false);
  return (
    <button 
      type="button" 
      onClick={async () => {
        setIsEnhancing(true);
        const improved = await enhanceTextWithAI(text, context);
        onApply(improved);
        setIsEnhancing(false);
      }} 
      className="btn btn-secondary"
      style={{ padding: '8px 12px', fontSize: '0.9rem', marginTop: '8px' }}
      disabled={isEnhancing || !text}
    >
      <Wand2 size={16} color="var(--accent-color)" /> {isEnhancing ? 'Enhancing...' : 'AI Enhance'}
    </button>
  );
};

export default function BuilderPage() {
  const { resumeData, setResumeData, updatePersonalInfo } = useResume();
  const [currentStep, setCurrentStep] = useState(0);
  const navigate = useNavigate();

  const handleNext = () => {
    if (currentStep < STEPS.length - 1) setCurrentStep(c => c + 1);
    else navigate('/preview');
  };

  return (
    <div className="animate-fade-in" style={{ padding: '2rem 1rem', maxWidth: '800px', margin: '0 auto' }}>
      <div className="step-indicator">
        {STEPS.map((_, i) => (
          <div key={i} className={`step-dot ${i === currentStep ? 'active' : ''} ${i < currentStep ? 'completed' : ''}`} />
        ))}
      </div>
      <h2 style={{ marginBottom: '2rem', textAlign: 'center' }}>{STEPS[currentStep]}</h2>
      
      <div className="glass-panel">
        {currentStep === 0 && (
          <div style={{ display: 'grid', gap: '1rem' }}>
            <input className="input-modern" placeholder="Full Name" value={resumeData.personalInfo.fullName} onChange={e => updatePersonalInfo({ fullName: e.target.value })} />
            <input className="input-modern" placeholder="Email" value={resumeData.personalInfo.email} onChange={e => updatePersonalInfo({ email: e.target.value })} />
            <input className="input-modern" placeholder="Phone" value={resumeData.personalInfo.phone} onChange={e => updatePersonalInfo({ phone: e.target.value })} />
            <input className="input-modern" placeholder="Address / Location" value={resumeData.personalInfo.address} onChange={e => updatePersonalInfo({ address: e.target.value })} />
            <div>
              <textarea className="input-modern" placeholder="Professional Summary" value={resumeData.personalInfo.summary} onChange={e => updatePersonalInfo({ summary: e.target.value })} />
              <AIAssistBtn text={resumeData.personalInfo.summary} context="summary" onApply={t => updatePersonalInfo({ summary: t })} />
            </div>
            <input className="input-modern" placeholder="LinkedIn URL (optional)" value={resumeData.personalInfo.linkedin || ''} onChange={e => updatePersonalInfo({ linkedin: e.target.value })} />
            <input className="input-modern" placeholder="GitHub URL (optional)" value={resumeData.personalInfo.github || ''} onChange={e => updatePersonalInfo({ github: e.target.value })} />
          </div>
        )}

        {currentStep === 1 && (
          <div>
            {resumeData.education.map((edu, i) => (
              <div key={edu.id} style={{ marginBottom: '1rem', padding: '1rem', border: '1px solid var(--border-color)', borderRadius: '8px' }}>
                <input className="input-modern" placeholder="School" value={edu.school} onChange={e => {
                  const n = [...resumeData.education]; n[i].school = e.target.value; setResumeData(d => ({ ...d, education: n }));
                }} style={{ marginBottom: '0.5rem' }} />
                <input className="input-modern" placeholder="Degree" value={edu.degree} onChange={e => {
                  const n = [...resumeData.education]; n[i].degree = e.target.value; setResumeData(d => ({ ...d, education: n }));
                }} style={{ marginBottom: '0.5rem' }} />
                <div style={{ display: 'flex', gap: '1rem', marginBottom: '0.5rem' }}>
                  <input className="input-modern" placeholder="Start Date" value={edu.startDate} onChange={e => {
                    const n = [...resumeData.education]; n[i].startDate = e.target.value; setResumeData(d => ({ ...d, education: n }));
                  }} />
                  <input className="input-modern" placeholder="End Date" value={edu.endDate} onChange={e => {
                    const n = [...resumeData.education]; n[i].endDate = e.target.value; setResumeData(d => ({ ...d, education: n }));
                  }} />
                </div>
                <textarea className="input-modern" placeholder="Description / Honors" value={edu.description} onChange={e => {
                  const n = [...resumeData.education]; n[i].description = e.target.value; setResumeData(d => ({ ...d, education: n }));
                }} />
                <button type="button" onClick={() => setResumeData(d => ({ ...d, education: d.education.filter(x => x.id !== edu.id) }))} className="btn btn-secondary" style={{ marginTop: '0.5rem', color: '#ff7b72' }}><Trash2 size={16} /> Remove</button>
              </div>
            ))}
            <button type="button" onClick={() => setResumeData(d => ({ ...d, education: [...d.education, { id: crypto.randomUUID(), school: '', degree: '', startDate: '', endDate: '', description: '' }] }))} className="btn btn-secondary"><Plus size={16} /> Add Education</button>
          </div>
        )}

        {currentStep === 2 && (
          <div>
            {resumeData.experience.map((exp, i) => (
              <div key={exp.id} style={{ marginBottom: '1rem', padding: '1rem', border: '1px solid var(--border-color)', borderRadius: '8px' }}>
                <input className="input-modern" placeholder="Company" value={exp.company} onChange={e => {
                  const n = [...resumeData.experience]; n[i].company = e.target.value; setResumeData(d => ({ ...d, experience: n }));
                }} style={{ marginBottom: '0.5rem' }} />
                <input className="input-modern" placeholder="Role" value={exp.role} onChange={e => {
                  const n = [...resumeData.experience]; n[i].role = e.target.value; setResumeData(d => ({ ...d, experience: n }));
                }} style={{ marginBottom: '0.5rem' }} />
                <div style={{ display: 'flex', gap: '1rem', marginBottom: '0.5rem' }}>
                  <input className="input-modern" placeholder="Start Date" value={exp.startDate} onChange={e => {
                    const n = [...resumeData.experience]; n[i].startDate = e.target.value; setResumeData(d => ({ ...d, experience: n }));
                  }} />
                  <input className="input-modern" placeholder="End Date" value={exp.endDate} onChange={e => {
                    const n = [...resumeData.experience]; n[i].endDate = e.target.value; setResumeData(d => ({ ...d, experience: n }));
                  }} />
                </div>
                <textarea className="input-modern" placeholder="Responsibilities and Achievements" value={exp.description} onChange={e => {
                  const n = [...resumeData.experience]; n[i].description = e.target.value; setResumeData(d => ({ ...d, experience: n }));
                }} />
                <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem' }}>
                  <AIAssistBtn text={exp.description} context="experience" onApply={t => {
                    const n = [...resumeData.experience]; n[i].description = t; setResumeData(d => ({ ...d, experience: n }));
                  }} />
                  <button type="button" onClick={() => setResumeData(d => ({ ...d, experience: d.experience.filter(x => x.id !== exp.id) }))} className="btn btn-secondary" style={{ color: '#ff7b72' }}><Trash2 size={16} /> Remove</button>
                </div>
              </div>
            ))}
            <button type="button" onClick={() => setResumeData(d => ({ ...d, experience: [...d.experience, { id: crypto.randomUUID(), company: '', role: '', startDate: '', endDate: '', description: '' }] }))} className="btn btn-secondary"><Plus size={16} /> Add Experience</button>
          </div>
        )}

        {currentStep === 3 && (
          <div>
            {resumeData.projects.map((proj, i) => (
              <div key={proj.id} style={{ marginBottom: '1rem', padding: '1rem', border: '1px solid var(--border-color)', borderRadius: '8px' }}>
                <input className="input-modern" placeholder="Project Title" value={proj.title} onChange={e => {
                  const n = [...resumeData.projects]; n[i].title = e.target.value; setResumeData(d => ({ ...d, projects: n }));
                }} style={{ marginBottom: '0.5rem' }} />
                <input className="input-modern" placeholder="Link (URL)" value={proj.link} onChange={e => {
                  const n = [...resumeData.projects]; n[i].link = e.target.value; setResumeData(d => ({ ...d, projects: n }));
                }} style={{ marginBottom: '0.5rem' }} />
                <input className="input-modern" placeholder="Technologies (comma separated)" value={proj.technologies.join(', ')} onChange={e => {
                  const n = [...resumeData.projects]; n[i].technologies = e.target.value.split(',').map(s=>s.trim()); setResumeData(d => ({ ...d, projects: n }));
                }} style={{ marginBottom: '0.5rem' }} />
                <textarea className="input-modern" placeholder="Description" value={proj.description} onChange={e => {
                  const n = [...resumeData.projects]; n[i].description = e.target.value; setResumeData(d => ({ ...d, projects: n }));
                }} />
                <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem' }}>
                  <AIAssistBtn text={proj.description} context="project" onApply={t => {
                    const n = [...resumeData.projects]; n[i].description = t; setResumeData(d => ({ ...d, projects: n }));
                  }} />
                  <button type="button" onClick={() => setResumeData(d => ({ ...d, projects: d.projects.filter(x => x.id !== proj.id) }))} className="btn btn-secondary" style={{ color: '#ff7b72' }}><Trash2 size={16} /> Remove</button>
                </div>
              </div>
            ))}
            <button type="button" onClick={() => setResumeData(d => ({ ...d, projects: [...d.projects, { id: crypto.randomUUID(), title: '', link: '', technologies: [], description: '' }] }))} className="btn btn-secondary"><Plus size={16} /> Add Project</button>
          </div>
        )}

        {currentStep === 4 && (
          <div>
            <div style={{ marginBottom: '1rem' }}>
              <label className="input-label">Skills (comma separated)</label>
              <textarea className="input-modern" placeholder="React, Node.js, Leadership..." value={resumeData.skills.join(', ')} onChange={e => {
                setResumeData(d => ({ ...d, skills: e.target.value.split(',').map(s => s.trim()) }));
              }} />
            </div>
            
            <div style={{ marginBottom: '1rem' }}>
               <label className="input-label">Achievements (one per line)</label>
               <textarea className="input-modern" placeholder="Employee of the month..." value={resumeData.achievements.join('\n')} onChange={e => {
                  setResumeData(d => ({ ...d, achievements: e.target.value.split('\n') }));
               }} />
            </div>

            <label className="input-label">Certifications</label>
            {resumeData.certifications.map((cert, i) => (
              <div key={cert.id} style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.5rem' }}>
                <input className="input-modern" placeholder="Title" value={cert.title} onChange={e => { const n=[...resumeData.certifications]; n[i].title=e.target.value; setResumeData(d=>({...d, certifications: n})); }} />
                <input className="input-modern" placeholder="Issuer" value={cert.issuer} onChange={e => { const n=[...resumeData.certifications]; n[i].issuer=e.target.value; setResumeData(d=>({...d, certifications: n})); }} />
                <button type="button" onClick={() => setResumeData(d => ({ ...d, certifications: d.certifications.filter(x => x.id !== cert.id) }))} className="btn btn-secondary"><Trash2 size={16} color="#ff7b72" /></button>
              </div>
            ))}
            <button type="button" onClick={() => setResumeData(d => ({ ...d, certifications: [...d.certifications, { id: crypto.randomUUID(), title: '', issuer: '', date: '' }] }))} className="btn btn-secondary"><Plus size={16} /> Add Certification</button>
          </div>
        )}

      </div>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '2rem' }}>
        <button onClick={() => setCurrentStep(c => Math.max(0, c - 1))} className="btn btn-secondary" disabled={currentStep === 0}>
          <ChevronLeft size={20} /> Back
        </button>
        <button onClick={handleNext} className="btn btn-primary">
          {currentStep === STEPS.length - 1 ? 'Preview Resume' : 'Next Step'} <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
}
