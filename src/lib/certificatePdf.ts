import { jsPDF } from 'jspdf';
import type { CourseCertificate } from '../types/models';
import { buildCertificateQrPayload, generateQrDataUrl } from './qr';

async function loadImageAsDataUrl(url: string): Promise<string | null> {
  try {
    const res = await fetch(url);
    if (!res.ok) return null;
    const blob = await res.blob();
    return await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(String(reader.result));
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  } catch {
    return null;
  }
}

export async function downloadCertificatePdf(cert: CourseCertificate): Promise<void> {
  const doc = new jsPDF({
    orientation: 'landscape',
    unit: 'pt',
    format: 'a4',
  });

  const width = doc.internal.pageSize.getWidth(); // 841.89
  const height = doc.internal.pageSize.getHeight(); // 595.28

  // Cream-white background
  doc.setFillColor(253, 252, 255);
  doc.rect(0, 0, width, height, 'F');

  // Lavender top header band
  doc.setFillColor(243, 240, 255);
  doc.rect(24, 24, width - 48, 106, 'F');

  // Outer indigo border
  doc.setDrawColor(91, 76, 228);
  doc.setLineWidth(4);
  doc.roundedRect(20, 20, width - 40, height - 40, 14, 14, 'S');

  // Inner gold border
  doc.setDrawColor(199, 160, 67);
  doc.setLineWidth(1.8);
  doc.roundedRect(30, 30, width - 60, height - 60, 10, 10, 'S');

  // Branding header with A2AI logo
  const logoDataUrl = await loadImageAsDataUrl('/images/a2ai-logo.jpg');
  if (logoDataUrl) {
    doc.addImage(logoDataUrl, 'JPEG', 48, 42, 68, 68);
  }

  const textStartX = logoDataUrl ? 128 : 56;
  doc.setTextColor(91, 76, 228);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(22);
  doc.text('A to AI', textStartX, 72);

  doc.setTextColor(91, 95, 122);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10.5);
  doc.text('AI-POWERED LEARNING PLATFORM  •  OFFICIAL ACADEMIC CREDENTIAL', textStartX, 92);

  // Seal crest
  const sealDataUrl = await loadImageAsDataUrl('/images/certificate-seal.jpg');
  if (sealDataUrl) {
    doc.addImage(sealDataUrl, 'JPEG', width - 140, 40, 84, 84);
  }

  // Title
  doc.setTextColor(30, 27, 75);
  doc.setFont('times', 'bold');
  doc.setFontSize(34);
  doc.text('Certificate of Completion', width / 2, 185, { align: 'center' });

  doc.setTextColor(91, 95, 122);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(13);
  doc.text('THIS IS PROUDLY PRESENTED TO', width / 2, 222, { align: 'center' });

  // Student name
  doc.setTextColor(67, 56, 202);
  doc.setFont('times', 'bolditalic');
  doc.setFontSize(32);
  doc.text(cert.studentName || 'Student', width / 2, 272, { align: 'center' });

  // Divider
  doc.setDrawColor(216, 210, 248);
  doc.setLineWidth(1.5);
  doc.line(210, 288, width - 210, 288);

  // Course details
  doc.setTextColor(91, 95, 122);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(12.5);
  doc.text(
    'for successfully satisfying all curriculum, assessment, and completion requirements of',
    width / 2,
    322,
    { align: 'center' }
  );

  doc.setTextColor(30, 27, 75);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(22);
  doc.text(cert.courseName || 'Course', width / 2, 362, { align: 'center' });

  doc.setTextColor(59, 130, 246);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13.5);
  doc.text(`Subject: ${cert.courseSubject || 'General'}`, width / 2, 390, { align: 'center' });

  if (cert.status === 'REVOKED') {
    doc.setTextColor(220, 38, 38);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(20);
    doc.text('STATUS: REVOKED', width / 2, 424, { align: 'center' });
  }

  // Footer metadata
  const dateStr = new Date(cert.completionDateMillis || Date.now()).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: '2-digit',
  });

  doc.setTextColor(30, 27, 75);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text(`Faculty: ${cert.facultyName || 'Faculty'}`, 56, height - 102);
  doc.text(`Completed: ${dateStr}`, 56, height - 82);

  doc.setTextColor(91, 95, 122);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.text(`Certificate #: ${cert.certificateNumber}`, 56, height - 62);
  doc.text(`Verification Token: ${cert.verificationToken}`, 56, height - 46);

  // QR code on bottom right
  const qrPayload = buildCertificateQrPayload(cert.verificationToken);
  const qrDataUrl = await generateQrDataUrl(qrPayload, 220);
  doc.addImage(qrDataUrl, 'PNG', width - 148, height - 148, 92, 92);

  doc.setTextColor(91, 95, 122);
  doc.setFontSize(9);
  doc.text('Scan to Verify', width - 102, height - 42, { align: 'center' });

  const safeNum = cert.certificateNumber.replace(/[^a-zA-Z0-9_-]/g, '_');
  doc.save(`AtoAI_Certificate_${safeNum}.pdf`);
}
