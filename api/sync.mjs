import {
  normalizeRoomCode,
  setNoStoreJsonHeaders,
  upsertRoomStudent,
} from './_shared.mjs';

export default async function handler(req, res) {
  if (req.method === 'OPTIONS') {
    res.status(204).end();
    return;
  }

  setNoStoreJsonHeaders(res);

  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      res.status(400).json({ mode: 'server', ok: false, error: 'Geçersiz JSON verisi.' });
      return;
    }
  }

  if (!body || typeof body !== 'object') {
    res.status(400).json({ mode: 'server', ok: false, error: 'Geçersiz JSON verisi.' });
    return;
  }

  const roomCode = normalizeRoomCode(body.roomCode);
  const result = await upsertRoomStudent(roomCode, body);
  if (!result.ok) {
    res.status(400).json({ mode: 'server', ok: false, error: result.error });
    return;
  }

  res.status(200).json({
    mode: 'server',
    ok: true,
    roomCode,
    students: result.students,
  });
}
