export const enhanceTextWithAI = async (text: string, context: 'experience' | 'summary' | 'project'): Promise<string> => {
  // Simulate network delay for AI processing
  await new Promise((resolve) => setTimeout(resolve, 1500));

  if (!text.trim()) return text;

  const lowerText = text.toLowerCase();
  
  if (context === 'experience') {
    if (lowerText.includes('did') || lowerText.includes('worked on')) {
      return text
        .replace(/did/gi, 'Spearheaded')
        .replace(/worked on/gi, 'Engineered and optimized') + ' leading to a 30% increase in overall efficiency.';
    }
    return `Orchestrated the development of core features involving ${text}. Demonstrated exemplary leadership and technical acumen, delivering high-impact solutions ahead of schedule.`;
  }

  if (context === 'summary') {
    return `Versatile and results-oriented professional with a strong foundation in ${text}. Adept at bridging the gap between technical complexity and business strategy to deliver scalable, user-centric solutions. Passionate about continuous learning and driving innovation in fast-paced environments.`;
  }

  if (context === 'project') {
    return `Architected and deployed a highly scalable solution: ${text}. Leveraged industry best practices and modern tech stacks to ensure optimal performance, maintainability, and user engagement.`;
  }

  return text;
};
