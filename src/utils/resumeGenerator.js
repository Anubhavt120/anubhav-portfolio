import { jsPDF } from 'jspdf';
import { personalInfo, educationData, skillCategories, experienceData, projectsData, certificationsData } from '../data/portfolioData';

/**
 * Creates and formats a pixel-perfect 1-page resume in PDF format
 */
export function buildResumePDF() {
  // A4 size: 210 x 297 mm
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4'
  });

  const pageWidth = 210;
  const margin = 14;
  const contentWidth = pageWidth - margin * 2;
  let y = 14;

  // Colors
  const primaryColor = [15, 30, 70]; // Dark Navy Blue (#0f1e46)
  const textColor = [30, 41, 59]; // Slate 800 (#1e293b)
  const mutedColor = [100, 116, 139]; // Slate 500
  const lineColor = [180, 200, 225]; // Soft blue line

  // Helper to draw section header
  const drawSectionHeader = (title) => {
    y += 4;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(...primaryColor);
    doc.text(title, margin, y);

    y += 1.5;
    doc.setDrawColor(...lineColor);
    doc.setLineWidth(0.4);
    doc.line(margin, y, margin + contentWidth, y);
    y += 3.5;
  };

  // 1. HEADER (Centered)
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.setTextColor(...primaryColor);
  doc.text('ANUBHAV TRIPATHI', pageWidth / 2, y, { align: 'center' });
  y += 5.5;

  // Contact line
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(40, 60, 110);
  const contactText = '+91-7307030396  |  anubhavtripathitripathiprs38@gmail.com  |  github.com/Anubhavt120  |  linkedin.com/in/t-anubhav-tripathi  |  Greater Noida, India';
  doc.text(contactText, pageWidth / 2, y, { align: 'center' });
  y += 2.5;

  // 2. OBJECTIVE
  drawSectionHeader('OBJECTIVE');
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(...textColor);
  const objectiveLines = doc.splitTextToSize(
    'Full Stack Developer with hands-on experience in building scalable web applications using the MERN Stack (MongoDB, Express.js, React.js, Node.js). Strong foundation in database systems, RESTful API architecture, and modern JavaScript. Seeking a Full Stack Web Developer role to build high-performance web solutions.',
    contentWidth
  );
  doc.text(objectiveLines, margin, y);
  y += objectiveLines.length * 3.8;

  // 3. EDUCATION
  drawSectionHeader('EDUCATION');
  // B.Tech
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(...textColor);
  doc.text('B.Tech — Computer Science & Engineering', margin, y);
  doc.setFont('helvetica', 'normal');
  doc.text('Batch (2025 – pursuing)', margin + contentWidth, y, { align: 'right' });
  y += 3.8;

  doc.setFontSize(8.5);
  doc.setTextColor(70, 80, 95);
  doc.text('Noida Institute of Engineering and Technology, Greater Noida  |  CGPA: 7.82/10', margin, y);
  y += 4.5;

  // Diploma
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(...textColor);
  doc.text('Diploma — Computer Science & Engineering', margin, y);
  doc.setFont('helvetica', 'normal');
  doc.text('Batch (2022 – 2025)', margin + contentWidth, y, { align: 'right' });
  y += 3.8;

  doc.setFontSize(8.5);
  doc.setTextColor(70, 80, 95);
  doc.text('Hewett Polytechnic Lucknow  |  70%', margin, y);
  y += 3.5;

  // 4. TECHNICAL SKILLS
  drawSectionHeader('TECHNICAL SKILLS');
  const skillsList = [
    { label: 'Languages:', value: 'C, Java' },
    { label: 'Databases:', value: 'MySQL, MongoDB' },
    { label: 'Frameworks:', value: 'ASP.Net MVC, Mern Stack' },
    { label: 'Tools:', value: 'GitHub, VS Code, IntelliJ IDEA' },
    { label: 'CS Fundamentals:', value: 'DSA, OOP, DBMS, Operating Systems' }
  ];

  skillsList.forEach((sk) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(...textColor);
    doc.text(sk.label, margin, y);

    doc.setFont('helvetica', 'normal');
    doc.setTextColor(50, 65, 85);
    doc.text(sk.value, margin + 35, y);
    y += 3.8;
  });

  // 5. EXPERIENCE
  drawSectionHeader('EXPERIENCE');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(...textColor);
  doc.text('ASP.Net MVC Development Intern', margin, y);
  doc.setFont('helvetica', 'normal');
  doc.text('2024 (July - August)', margin + contentWidth, y, { align: 'right' });
  y += 3.8;

  doc.setFont('helvetica', 'italic');
  doc.setFontSize(8.5);
  doc.setTextColor(70, 80, 95);
  doc.text('Techpile Technology (P) Ltd., Lucknow', margin, y);
  y += 4;

  const expBullets = [
    'Developed a College Management System using ASP.NET MVC, C#, SQL Server, HTML, CSS, and Bootstrap, implementing modules for student, faculty, course, and attendance management.',
    'Designed and integrated CRUD operations, user authentication, and database connectivity using Entity Framework, ensuring efficient data management and a user-friendly interface.'
  ];

  expBullets.forEach((bullet) => {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.2);
    doc.setTextColor(...textColor);
    doc.text('•', margin + 2, y);
    const bulletLines = doc.splitTextToSize(bullet, contentWidth - 8);
    doc.text(bulletLines, margin + 6, y);
    y += bulletLines.length * 3.6 + 0.8;
  });

  // 6. PROJECTS
  drawSectionHeader('PROJECTS');
  
  // Project 1
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(...textColor);
  doc.text('College Management System (ASP.NET MVC Project)', margin, y);
  doc.setFont('helvetica', 'normal');
  doc.text('(2024)', margin + contentWidth, y, { align: 'right' });
  y += 4;

  const proj1Bullets = [
    'Developed a web-based College Management System using ASP.NET MVC, C#, SQL Server, Entity Framework, HTML, CSS, Bootstrap, and JavaScript to manage students, faculty, courses, attendance, and academic records.',
    'Implemented key features such as user authentication and role-based login (Admin, Faculty, Student), along with CRUD (Create, Read, Update, Delete) operations for student, faculty, course, and department management.',
    'Designed a responsive and user-friendly interface with secure database integration, enabling efficient data management, faster record retrieval, and streamlined college administration.'
  ];

  proj1Bullets.forEach((bullet) => {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.2);
    doc.setTextColor(...textColor);
    doc.text('•', margin + 2, y);
    const bulletLines = doc.splitTextToSize(bullet, contentWidth - 8);
    doc.text(bulletLines, margin + 6, y);
    y += bulletLines.length * 3.6 + 0.8;
  });

  y += 1;

  // Project 2
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(...textColor);
  doc.text('Carpet Management System: -Ongoing', margin, y);
  doc.setFont('helvetica', 'normal');
  doc.text('(2026)', margin + contentWidth, y, { align: 'right' });
  y += 4;

  const proj2Bullets = [
    'Developed a Carpet Management System to manage carpet inventory, customer details, orders, and sales efficiently through a centralized system.',
    'Implemented features for carpet stock management, order tracking, customer management, and reporting, reducing manual record-keeping and improving data accessibility.'
  ];

  proj2Bullets.forEach((bullet) => {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.2);
    doc.setTextColor(...textColor);
    doc.text('•', margin + 2, y);
    const bulletLines = doc.splitTextToSize(bullet, contentWidth - 8);
    doc.text(bulletLines, margin + 6, y);
    y += bulletLines.length * 3.6 + 0.8;
  });

  // 7. CERTIFICATIONS
  drawSectionHeader('CERTIFICATIONS');
  const certs = [
    '• Database Programming with SQL (Oracle)',
    '• Intro to Cybersecurity (Cisco)'
  ];

  certs.forEach((cert) => {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(...textColor);
    doc.text(cert, margin + 2, y);
    y += 4.2;
  });

  return doc;
}

/**
 * Directly downloads the PDF file in the browser
 */
export function downloadResumePDF() {
  try {
    const doc = buildResumePDF();
    doc.save('Anubhav_Tripathi_Resume.pdf');
    return true;
  } catch (error) {
    console.error('Failed to generate/download PDF:', error);
    // Fallback: direct anchor download of static file
    const link = document.createElement('a');
    link.href = '/Anubhav_Tripathi_Resume.pdf';
    link.download = 'Anubhav_Tripathi_Resume.pdf';
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    return false;
  }
}
