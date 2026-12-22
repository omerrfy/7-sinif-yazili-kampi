import { getStore } from '@netlify/blobs';

const STORE_NAME = 'yazili-kampi-rooms';

function normalizeRoomCode(raw) {
  if (!raw || typeof raw !== 'string') return '7-SINIF';
  const mapped = raw
    .replace(/[çÇ]/g, 'C')
    .replace(/[ğĞ]/g, 'G')
    .replace(/[ıİ]/g, 'I')
    .replace(/[öÖ]/g, 'O')
    .replace(/[şŞ]/g, 'S')
    .replace(/[üÜ]/g, 'U')
    .toUpperCase()
    .replace(/[\s_]+/g, '-')
    .replace(/[^A-Z0-9-]/g, '')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 20);
  return mapped || '7-SINIF';
}

function sanitizeStudentId(raw) {
  if (!raw || typeof raw !== 'string') return '';
  return raw
    .trim()
    .replace(/[^a-zA-Z0-9_-]/g, '')
    .slice(0, 64);
}

function jsonResponse(payload, status = 200) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

async function listRoomStudents(store, roomCode) {
  const prefix = `${roomCode}/`;
  const { blobs } = await store.list({ prefix });
  if (!Array.isArray(blobs) || blobs.length === 0) return [];

  const records = await Promise.all(
    blobs.map((b) =>
      store
        .get(b.key, { type: 'json', consistency: 'strong' })
        .catch(() => null)
    )
  );

  return records.filter(
    (rec) =>
      rec &&
      typeof rec === 'object' &&
      typeof rec.studentId === 'string' &&
      typeof rec.name === 'string'
  );
}

export default async function handler(req) {
  if (req.method === 'OPTIONS') {
    return new Response(null, { status: 204 });
  }

  const url = new URL(req.url);

  try {
    const store = getStore({ name: STORE_NAME, consistency: 'strong' });

    if (req.method === 'GET' && url.pathname === '/api/leaderboard') {
      const roomCode = normalizeRoomCode(url.searchParams.get('room'));
      const students = await listRoomStudents(store, roomCode);
      return jsonResponse({ mode: 'server', roomCode, students }, 200);
    }

    if (req.method === 'POST' && url.pathname === '/api/sync') {
      let incoming;
      try {
        incoming = await req.json();
      } catch {
        return jsonResponse(
          { mode: 'server', ok: false, error: 'Geçersiz JSON verisi.' },
          400
        );
      }

      const studentId = sanitizeStudentId(incoming?.studentId);
      const name =
        typeof incoming?.name === 'string' ? incoming.name.trim() : '';

      if (!studentId || !name) {
        return jsonResponse(
          {
            mode: 'server',
            ok: false,
            error: 'studentId ve name alanları zorunludur.',
          },
          400
        );
      }

      const roomCode = normalizeRoomCode(incoming?.roomCode);
      const key = `${roomCode}/${studentId}`;
      const existing = await store
        .get(key, { type: 'json', consistency: 'strong' })
        .catch(() => null);

      const nowIso = new Date().toISOString();
      const merged = {
        ...(existing && typeof existing === 'object' ? existing : {}),
        ...incoming,
        studentId,
        name: name.slice(0, 28),
        roomCode,
        joinedAt:
          (existing && typeof existing.joinedAt === 'string'
            ? existing.joinedAt
            : null) ||
          (typeof incoming.joinedAt === 'string' ? incoming.joinedAt : nowIso),
        lastSeenAt:
          typeof incoming.lastSeenAt === 'string'
            ? incoming.lastSeenAt
            : nowIso,
      };

      await store.setJSON(key, merged);

      const students = await listRoomStudents(store, roomCode);
      const hasSelf = students.some((s) => s.studentId === studentId);
      const finalStudents = hasSelf ? students : [...students, merged];

      return jsonResponse(
        { mode: 'server', ok: true, roomCode, students: finalStudents },
        200
      );
    }

    return jsonResponse({ error: 'Method or path not allowed' }, 405);
  } catch (err) {
    return jsonResponse(
      {
        mode: 'server',
        ok: false,
        error: err instanceof Error ? err.message : 'Sunucu hatası.',
      },
      500
    );
  }
}

export const config = {
  path: ['/api/leaderboard', '/api/sync'],
};
