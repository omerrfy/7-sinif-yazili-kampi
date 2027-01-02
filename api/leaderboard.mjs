import {
  normalizeRoomCode,
  readRoomStudents,
  setNoStoreJsonHeaders,
} from './_shared.mjs';

export default async function handler(req, res) {
  if (req.method === 'OPTIONS') {
    res.status(204).end();
    return;
  }

  setNoStoreJsonHeaders(res);

  if (req.method !== 'GET') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  const rawRoom = Array.isArray(req.query?.room) ? req.query.room[0] : req.query?.room;
  const roomCode = normalizeRoomCode(rawRoom);
  const students = await readRoomStudents(roomCode);

  res.status(200).json({
    mode: 'server',
    roomCode,
    students,
  });
}
