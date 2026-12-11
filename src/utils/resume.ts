import { PORTFOLIO_DATA } from '../data/portfolio';

/**
 * Generates a clean, valid single-page PDF document from the portfolio data
 * if a static PDF file has not yet been placed at `/public/resume/Rizwan_Khan_Resume.pdf`.
 */
function buildFallbackResumePdfBytes(): Uint8Array {
  const { personal, education, skills, projects, learning, socials } = PORTFOLIO_DATA;

  const lines = [
    personal.fullName,
    `${personal.role} | ${personal.university}, ${personal.location}`,
    `Email: ${socials.email} | GitHub: ${socials.githubHandle} | LinkedIn: ${socials.linkedinHandle}`,
    '------------------------------------------------------------------------',
    'EDUCATION',
    `${education[0].degree}`,
    `${education[0].institution}, ${education[0].location} (${education[0].status})`,
    '',
    'PROFILE',
    personal.shortIntro,
    '',
    'TECHNICAL SKILLS',
    ...skills.map((cat) => `${cat.title}: ${cat.items.map((i) => i.name).join(', ')}`),
    '',
    'PROJECTS',
    ...projects.flatMap((p) => [`- ${p.title}: ${p.description}`]),
    '',
    'CURRENTLY LEARNING',
    learning.map((l) => l.title).join(', '),
  ];

  // Wrap lines cleanly at ~82 characters for standard Letter PDF layout
  const wrappedLines: string[] = [];
  for (const raw of lines) {
    if (raw.length <= 82) {
      wrappedLines.push(raw);
    } else {
      const words = raw.split(' ');
      let current = '';
      for (const word of words) {
        if ((current + ' ' + word).trim().length > 82) {
          wrappedLines.push(current.trim());
          current = word;
        } else {
          current = (current + ' ' + word).trim();
        }
      }
      if (current) wrappedLines.push(current.trim());
    }
  }

  const escapePdfText = (text: string) =>
    text.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');

  let contentStream = 'BT\n/F1 11 Tf\n54 740 Td\n16 TL\n';
  wrappedLines.forEach((line, idx) => {
    if (idx === 0) {
      contentStream += `/F2 15 Tf (${escapePdfText(line)}) Tj T*\n/F1 10.5 Tf\n`;
    } else if (
      line === 'EDUCATION' ||
      line === 'PROFILE' ||
      line === 'TECHNICAL SKILLS' ||
      line === 'PROJECTS' ||
      line === 'CURRENTLY LEARNING'
    ) {
      contentStream += `/F2 11 Tf (${escapePdfText(line)}) Tj T*\n/F1 10.5 Tf\n`;
    } else {
      contentStream += `(${escapePdfText(line)}) Tj T*\n`;
    }
  });
  contentStream += 'ET';

  const objects: string[] = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>\nendobj\n',
    '4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n',
    `6 0 obj\n<< /Length ${contentStream.length} >>\nstream\n${contentStream}\nendstream\nendobj\n`,
  ];

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];
  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += obj;
  }
  const xrefOffset = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (let i = 1; i <= objects.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  return new TextEncoder().encode(pdf);
}

export async function downloadResume(): Promise<'static' | 'generated'> {
  const { resumePath, resumeFileName } = PORTFOLIO_DATA.personal;

  try {
    const response = await fetch(resumePath, { method: 'HEAD' });
    const contentType = response.headers.get('content-type') || '';
    if (response.ok && contentType.includes('pdf')) {
      const link = document.createElement('a');
      link.href = resumePath;
      link.download = resumeFileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      return 'static';
    }
  } catch {
    // Fall through to generated PDF resume when static PDF is not placed yet
  }

  const pdfBytes = buildFallbackResumePdfBytes();
  const blob = new Blob([pdfBytes.buffer as ArrayBuffer], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = resumeFileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  return 'generated';
}
