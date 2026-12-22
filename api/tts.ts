export default async function handler(req: any, res: any) {
  const tl = String(req.query?.tl || 'te').replace(/[^a-zA-Z-]/g, '');
  const q = String(req.query?.q || '').slice(0, 200);
  if (!q) {
    res.status(400).json({ error: 'Missing q' });
    return;
  }

  const urls = [
    `https://translate.google.com/translate_tts?ie=UTF-8&client=gtx&tl=${encodeURIComponent(tl)}&q=${encodeURIComponent(q)}`,
    `https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=${encodeURIComponent(tl)}&q=${encodeURIComponent(q)}`,
  ];

  for (const url of urls) {
    try {
      const upstream = await fetch(url, {
        headers: {
          'User-Agent':
            'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
          Referer: 'https://translate.google.com/',
        },
      });
      if (upstream.ok) {
        const buf = Buffer.from(await upstream.arrayBuffer());
        if (buf.length > 0) {
          res.setHeader('Content-Type', 'audio/mpeg');
          res.setHeader('Cache-Control', 'public, max-age=86400');
          res.status(200).send(buf);
          return;
        }
      }
    } catch {
      // try next provider
    }
  }

  res.status(502).json({ error: 'TTS upstream unavailable' });
}
