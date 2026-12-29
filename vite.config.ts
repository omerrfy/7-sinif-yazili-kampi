import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import type { IncomingMessage, ServerResponse } from 'node:http';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const LEADERBOARD_FILE = path.resolve(process.cwd(), '.local-leaderboard.json');

interface StoredStudentRecord {
  studentId: string;
  name: string;
  roomCode: string;
  joinedAt?: string;
  lastSeenAt?: string;
  [key: string]: unknown;
}

function normalizeRoomCode(raw?: string | null): string {
  if (!raw) return '7-SINIF';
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

function readAllRecords(): StoredStudentRecord[] {
  try {
    if (!fs.existsSync(LEADERBOARD_FILE)) return [];
    const raw = fs.readFileSync(LEADERBOARD_FILE, 'utf8');
    if (!raw.trim()) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as StoredStudentRecord[]) : [];
  } catch {
    return [];
  }
}

function writeAllRecords(records: StoredStudentRecord[]): void {
  try {
    fs.writeFileSync(LEADERBOARD_FILE, JSON.stringify(records, null, 2), 'utf8');
  } catch {
    // Ignore disk errors in restricted environments
  }
}

function sendJson(res: ServerResponse, status: number, payload: unknown): void {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(payload));
}

function readBody(req: IncomingMessage): Promise<string> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    let totalBytes = 0;
    req.on('data', (chunk: Buffer) => {
      totalBytes += chunk.length;
      if (totalBytes > 512 * 1024) {
        reject(new Error('Payload too large'));
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    req.on('error', reject);
  });
}

async function handleLocalGradeApi(
  req: IncomingMessage,
  res: ServerResponse
): Promise<void> {
  if (req.method === 'OPTIONS') {
    res.statusCode = 204;
    res.end();
    return;
  }

  if (req.method !== 'POST') {
    sendJson(res, 405, { source: 'fallback', reason: 'error' });
    return;
  }

  const apiKey = (process.env.GEMINI_API_KEY ?? '').trim();
  if (!apiKey) {
    sendJson(res, 200, { source: 'fallback', reason: 'no_key' });
    return;
  }

  try {
    const rawBody = await readBody(req);
    // Delegate to the Netlify v2 handler directly via absolute file URL so Vite's
    // bundled temp config dir (node_modules/.vite-temp/) never breaks resolution.
    const handlerUrl = pathToFileURL(
      path.resolve(process.cwd(), 'netlify/functions/grade-answer.mjs')
    ).href;
    const mod = await import(/* @vite-ignore */ handlerUrl);
    const webReq = new Request('http://localhost/api/grade', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: rawBody,
    });
    const webRes: Response = await mod.default(webReq);
    const text = await webRes.text();
    res.statusCode = webRes.status;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.setHeader('Cache-Control', 'no-store');
    res.end(text);
  } catch {
    sendJson(res, 200, { source: 'fallback', reason: 'error' });
  }
}

function createLocalApiMiddleware() {
  return async (
    req: IncomingMessage,
    res: ServerResponse,
    next: () => void
  ): Promise<void> => {
    const reqUrl = req.url ?? '';

    if (reqUrl.startsWith('/api/grade')) {
      await handleLocalGradeApi(req, res);
      return;
    }

    if (!reqUrl.startsWith('/api/leaderboard') && !reqUrl.startsWith('/api/sync')) {
      next();
      return;
    }

    if (req.method === 'OPTIONS') {
      res.statusCode = 204;
      res.end();
      return;
    }

    const parsedUrl = new URL(reqUrl, 'http://localhost');

    if (parsedUrl.pathname === '/api/leaderboard' && req.method === 'GET') {
      const roomCode = normalizeRoomCode(parsedUrl.searchParams.get('room'));
      const all = readAllRecords();
      const students = all.filter(
        (rec) => normalizeRoomCode(rec.roomCode) === roomCode
      );
      sendJson(res, 200, { mode: 'server', roomCode, students });
      return;
    }

    if (parsedUrl.pathname === '/api/sync' && req.method === 'POST') {
      try {
        const rawBody = await readBody(req);
        const incoming = JSON.parse(rawBody) as Partial<StoredStudentRecord>;
        const studentId =
          typeof incoming.studentId === 'string' ? incoming.studentId.trim() : '';
        const name =
          typeof incoming.name === 'string' ? incoming.name.trim() : '';

        if (!studentId || !name) {
          sendJson(res, 400, {
            mode: 'server',
            ok: false,
            error: 'studentId ve name alanları zorunludur.',
          });
          return;
        }

        const roomCode = normalizeRoomCode(
          typeof incoming.roomCode === 'string' ? incoming.roomCode : '7-SINIF'
        );
        const all = readAllRecords();
        const existingIndex = all.findIndex(
          (rec) =>
            normalizeRoomCode(rec.roomCode) === roomCode &&
            rec.studentId === studentId
        );

        const nowIso = new Date().toISOString();
        const existing = existingIndex >= 0 ? all[existingIndex] : null;
        const merged: StoredStudentRecord = {
          ...(existing ?? {}),
          ...incoming,
          studentId,
          name: name.slice(0, 28),
          roomCode,
          joinedAt:
            (existing?.joinedAt as string | undefined) ||
            (typeof incoming.joinedAt === 'string' ? incoming.joinedAt : nowIso),
          lastSeenAt:
            typeof incoming.lastSeenAt === 'string' ? incoming.lastSeenAt : nowIso,
        };

        if (existingIndex >= 0) {
          all[existingIndex] = merged;
        } else {
          all.push(merged);
        }

        writeAllRecords(all);
        const students = all.filter(
          (rec) => normalizeRoomCode(rec.roomCode) === roomCode
        );
        sendJson(res, 200, { mode: 'server', ok: true, roomCode, students });
      } catch {
        sendJson(res, 400, {
          mode: 'server',
          ok: false,
          error: 'Geçersiz JSON verisi.',
        });
      }
      return;
    }

    next();
  };
}

function localApiPlugin(): Plugin {
  return {
    name: 'local-yazili-kampi-api',
    configureServer(server) {
      server.middlewares.use(createLocalApiMiddleware());
    },
    configurePreviewServer(server) {
      server.middlewares.use(createLocalApiMiddleware());
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), localApiPlugin()],
});
