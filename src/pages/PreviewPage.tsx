import React, { useState } from 'react';
import { useResume } from '../context/ResumeContext';
import { exportToPDF } from '../utils/pdfExport';
import TemplateMinimal from '../components/ResumeTemplates/TemplateMinimal';
import TemplateModern from '../components/ResumeTemplates/TemplateModern';
import PortfolioViewer from '../components/PortfolioViewer/PortfolioViewer';
import { Download, LayoutTemplate, Globe } from 'lucide-react';

export default function PreviewPage() {
  const { resumeData } = useResume();
  const [view, setView] = useState<'minimal' | 'modern' | 'portfolio'>('modern');

  return (
    <div className="animate-fade-in" style={{ padding: '2rem 0' }}>
      {/* Toolbar */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', backgroundColor: 'var(--surface-color)', borderRadius: '8px', padding: '4px' }}>
          <button 
            className={`btn ${view === 'minimal' ? 'btn-primary' : ''}`} 
            style={{ backgroundColor: view === 'minimal' ? 'var(--primary-color)' : 'transparent', border: 'none', color: view === 'minimal' ? '#fff' : 'var(--text-color)' }}
            onClick={() => setView('minimal')}
          >
            <LayoutTemplate size={18} /> Minimal Resume
          </button>
          <button 
            className={`btn ${view === 'modern' ? 'btn-primary' : ''}`} 
            style={{ backgroundColor: view === 'modern' ? 'var(--primary-color)' : 'transparent', border: 'none', color: view === 'modern' ? '#fff' : 'var(--text-color)' }}
            onClick={() => setView('modern')}
          >
            <LayoutTemplate size={18} /> Modern Resume
          </button>
          <button 
            className={`btn ${view === 'portfolio' ? 'btn-primary' : ''}`} 
            style={{ backgroundColor: view === 'portfolio' ? 'var(--primary-color)' : 'transparent', border: 'none', color: view === 'portfolio' ? '#fff' : 'var(--text-color)' }}
            onClick={() => setView('portfolio')}
          >
            <Globe size={18} /> Web Portfolio
          </button>
        </div>

        {view !== 'portfolio' && (
          <button onClick={() => exportToPDF(`${resumeData.personalInfo.fullName.replace(/\s+/g, '_') || 'Resume'}_Resume.pdf`)} className="btn btn-secondary">
            <Download size={18} /> Download PDF
          </button>
        )}
      </div>

      {/* Viewer Area */}
      <div style={{ display: 'flex', justifyContent: 'center' }}>
        {view === 'minimal' && (
          <div style={{ boxShadow: '0 10px 30px rgba(0,0,0,0.5)', overflow: 'hidden' }}>
            <TemplateMinimal data={resumeData} />
          </div>
        )}
        {view === 'modern' && (
          <div style={{ boxShadow: '0 10px 30px rgba(0,0,0,0.5)', overflow: 'hidden' }}>
            <TemplateModern data={resumeData} />
          </div>
        )}
        {view === 'portfolio' && (
          <div style={{ width: '100%', borderRadius: '16px', overflow: 'hidden', border: '1px solid var(--border-color)' }}>
            <PortfolioViewer data={resumeData} />
          </div>
        )}
      </div>
    </div>
  );
}
