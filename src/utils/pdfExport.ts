import html2pdf from 'html2pdf.js';

export const exportToPDF = (filename = 'resume.pdf') => {
  const element = document.getElementById('resume-preview-document');
  if (!element) return;

  const opt = {
    margin: 0,
    filename: filename,
    image: { type: 'jpeg' as const, quality: 0.98 },
    html2canvas: { scale: 2, useCORS: true },
    jsPDF: { unit: 'in' as const, format: 'letter' as const, orientation: 'portrait' as const }
  };

  html2pdf().set(opt).from(element).save();
};
