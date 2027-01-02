// Shared room storage helper for Vercel Serverless Functions (/api/leaderboard & /api/sync)
// Uses Upstash / Vercel KV REST API (zero extra npm dependencies) when configured,
// with a clean in-memory fallback so the API never crashes.

const memoryRooms = new Map();

export function normalizeRoomCode(raw) {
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

function getRedisConfig() {
  const url = (
    process.env.UPSTASH_REDIS_REST_URL ||
    process.env.KV_REST_API_URL ||
    ''
  )
    .trim()
    .replace(/\/$/, '');
  const token = (
    process.env.UPSTASH_REDIS_REST_TOKEN ||
    process.env.KV_REST_API_TOKEN ||
    ''
  ).trim();
  if (url && token) return { url, token };
  return null;
}

async function redisCommand(config, args) {
  const res = await fetch(config.url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${config.token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(args),
  });
  if (!res.ok) {
    throw new Error(`Redis HTTP ${res.status}`);
  }
  const data = await res.json();
  return data?.result;
}

export async function readRoomStudents(roomCode) {
  const redis = getRedisConfig();
  const hashKey = `yazili:room:${roomCode}`;

  if (redis) {
    try {
      const raw = await redisCommand(redis, ['HVALS', hashKey]);
      if (Array.isArray(raw)) {
        const parsed = [];
        for (const item of raw) {
          try {
            const obj = typeof item === 'string' ? JSON.parse(item) : item;
            if (obj && typeof obj === 'object' && obj.studentId && obj.name) {
              parsed.push(obj);
            }
          } catch {
            // skip malformed record
          }
        }
        return parsed;
      }
    } catch (err) {
      console.error('[leaderboard] Redis read error:', err?.message || err);
    }
  }

  const map = memoryRooms.get(roomCode);
  return map ? Array.from(map.values()) : [];
}

export async function upsertRoomStudent(roomCode, incoming) {
  const studentId =
    typeof incoming?.studentId === 'string' ? incoming.studentId.trim() : '';
  const name =
    typeof incoming?.name === 'string' ? incoming.name.trim() : '';

  if (!studentId || !name) {
    return { ok: false, error: 'studentId ve name alanları zorunludur.' };
  }

  const redis = getRedisConfig();
  const hashKey = `yazili:room:${roomCode}`;
  const nowIso = new Date().toISOString();

  let existing = null;
  if (redis) {
    try {
      const rawExisting = await redisCommand(redis, ['HGET', hashKey, studentId]);
      if (typeof rawExisting === 'string' && rawExisting) {
        existing = JSON.parse(rawExisting);
      }
    } catch {
      existing = null;
    }
  } else {
    const map = memoryRooms.get(roomCode);
    existing = map ? map.get(studentId) ?? null : null;
  }

  const merged = {
    ...(existing ?? {}),
    ...incoming,
    studentId,
    name: name.slice(0, 28),
    roomCode,
    joinedAt: existing?.joinedAt || incoming.joinedAt || nowIso,
    lastSeenAt: incoming.lastSeenAt || nowIso,
  };

  if (redis) {
    try {
      await redisCommand(redis, ['HSET', hashKey, studentId, JSON.stringify(merged)]);
    } catch (err) {
      console.error('[leaderboard] Redis write error:', err?.message || err);
    }
  } else {
    if (!memoryRooms.has(roomCode)) {
      memoryRooms.set(roomCode, new Map());
    }
    memoryRooms.get(roomCode).set(studentId, merged);
  }

  const students = await readRoomStudents(roomCode);
  return { ok: true, students };
}

export function setNoStoreJsonHeaders(res) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
}
