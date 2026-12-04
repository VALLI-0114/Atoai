export interface ExtractedDocument {
  fileName: string;
  mimeType: string;
  textPreview: string;
  chunks: string[];
}

export function chunkText(text: string, chunkSize = 800, overlap = 120): string[] {
  if (!text.trim()) return [];
  const result: string[] = [];
  let start = 0;
  while (start < text.length && result.length < 35) {
    const end = Math.min(start + chunkSize, text.length);
    result.push(text.slice(start, end));
    if (end >= text.length) break;
    start = Math.max(end - overlap, start + 1);
  }
  return result;
}

export function retrieveRelevantChunks(chunks: string[], query: string, topK = 5): string[] {
  if (chunks.length === 0) return [];
  const terms = Array.from(
    new Set(
      query
        .toLowerCase()
        .split(/[^a-z0-9]+/)
        .filter((t) => t.length >= 2)
    )
  );
  if (terms.length === 0) return chunks.slice(0, topK);

  return chunks
    .map((chunk, idx) => {
      const lower = chunk.toLowerCase();
      let score = 0;
      for (const term of terms) {
        let pos = lower.indexOf(term);
        while (pos >= 0) {
          score += 1;
          pos = lower.indexOf(term, pos + term.length);
        }
      }
      return { idx, score, chunk };
    })
    .sort((a, b) => b.score - a.score || a.idx - b.idx)
    .slice(0, topK)
    .map((item) => item.chunk);
}

function extractTextFromPdfLatin1(bytes: Uint8Array): string {
  const decoder = new TextDecoder('latin1');
  const content = decoder.decode(bytes);
  const regex = /\(([^()]{2,200})\)\s*Tj/g;
  const parts: string[] = [];
  let totalLen = 0;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(content)) !== null) {
    const part = match[1]
      .replace(/\\\(/g, '(')
      .replace(/\\\)/g, ')')
      .replace(/\\n/g, ' ');
    if (/[a-zA-Z0-9]/.test(part)) {
      parts.push(part);
      totalLen += part.length + 1;
      if (totalLen > 20000) break;
    }
  }
  return parts.join(' ').trim();
}

export async function extractDocumentFromFile(file: File): Promise<ExtractedDocument> {
  const maxBytes = 8 * 1024 * 1024;
  const slice = file.size > maxBytes ? file.slice(0, maxBytes) : file;
  const buffer = await slice.arrayBuffer();
  const bytes = new Uint8Array(buffer);
  const isPdf =
    file.type.toLowerCase().includes('pdf') || file.name.toLowerCase().endsWith('.pdf');

  const rawText = isPdf
    ? extractTextFromPdfLatin1(bytes)
    : new TextDecoder('utf-8', { fatal: false }).decode(bytes);

  const cleaned = rawText
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  const chunks = chunkText(cleaned, 800, 120);
  const preview = cleaned
    ? cleaned.slice(0, 900)
    : isPdf
      ? `PDF document uploaded (${file.name}). Ask A to AI will inspect available excerpts.`
      : `Empty document (${file.name}).`;

  return {
    fileName: file.name.slice(0, 180),
    mimeType: (file.type || 'application/octet-stream').slice(0, 100),
    textPreview: preview,
    chunks: chunks.slice(0, 35),
  };
}
