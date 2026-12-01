/**
 * resume.js — where the resume file lives and how it is described.
 *
 * Put the PDF in /public (e.g. public/Ahmed-Jahin-Akif-Resume.pdf).
 * The file name is what visitors get when they download it, so make it
 * descriptive: recruiters' download folders are full of "resume.pdf".
 */
export const resume = {
  // Spaces and brackets in the file name must be URL-encoded here.
  file: '/' + encodeURIComponent('Ahmed_jahin_akif_CV.pdf'),
  downloadName: 'Ahmed-Jahin-Akif-CV-Applied-AI-Engineer.pdf',
  pages: 2,
  updated: 'Dec 2026', // bump this whenever you replace the PDF
};
