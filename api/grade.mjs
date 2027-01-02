// Vercel Serverless Function adapter for /api/grade
// Reuses the exact battle-tested Gemini 3.x Flash-Lite + auto-discovery handler!

import gradeHandler from '../netlify/functions/grade-answer.mjs';

export default async function handler(req, res) {
  if (req.method === 'OPTIONS') {
    res.status(204).end();
    return;
  }

  const protocol = req.headers['x-forwarded-proto'] || 'https';
  const host = req.headers.host || 'localhost';
  const url = `${protocol}://${host}${req.url || '/api/grade'}`;

  let rawBody;
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    rawBody = typeof req.body === 'string' ? req.body : JSON.stringify(req.body ?? {});
  }

  const webReq = new Request(url, {
    method: req.method || 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: rawBody,
  });

  const webRes = await gradeHandler(webReq);
  const text = await webRes.text();

  res.status(webRes.status);
  res.setHeader(
    'Content-Type',
    webRes.headers.get('content-type') || 'application/json; charset=utf-8'
  );
  res.setHeader('Cache-Control', 'no-store');
  res.send(text);
}
