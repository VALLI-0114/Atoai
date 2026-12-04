import QRCode from 'qrcode';

export function buildExamQrPayload(examId: string, accessToken: string): string {
  return `atoai://exam/${examId}?token=${accessToken}`;
}

export function buildCertificateQrPayload(verificationToken: string): string {
  return `atoai://verify/${verificationToken}`;
}

export interface ParsedQrAction {
  type: 'EXAM' | 'EXAM_TOKEN' | 'CERTIFICATE';
  primaryId: string;
  token: string;
}

export function parseQrPayload(raw: string): ParsedQrAction | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;

  const upper = trimmed.toUpperCase();
  if (upper.startsWith('ATOAI://EXAM/') || trimmed.startsWith('atoai://exam/')) {
    const withoutScheme = trimmed.slice('atoai://exam/'.length);
    const [examId, token = ''] = withoutScheme.split('?token=');
    if (examId.trim()) {
      return { type: 'EXAM', primaryId: examId.trim(), token: token.trim() };
    }
  }

  if (upper.startsWith('ATOAI://VERIFY/') || trimmed.startsWith('atoai://verify/')) {
    const token = trimmed.slice('atoai://verify/'.length).trim();
    if (token) {
      return { type: 'CERTIFICATE', primaryId: token, token };
    }
  }

  if (upper.startsWith('EXAM_') || upper.startsWith('EX')) {
    return { type: 'EXAM_TOKEN', primaryId: trimmed, token: trimmed };
  }

  if (upper.startsWith('CERT_') || upper.startsWith('VER_')) {
    return { type: 'CERTIFICATE', primaryId: trimmed, token: trimmed };
  }

  return null;
}

export async function generateQrDataUrl(content: string, size = 320): Promise<string> {
  return QRCode.toDataURL(content || 'A_TO_AI', {
    width: size,
    margin: 1,
    color: {
      dark: '#1D2D35',
      light: '#FFFFFF',
    },
  });
}
