import { StudentRecord } from '../types/leaderboard';

export const DEFAULT_ROOM_CODE = '7-SINIF';
const LOCAL_ROOMS_KEY = 'yazili_kampi_room_records_v1';

export function normalizeRoomCode(raw?: string | null): string {
  if (!raw) return DEFAULT_ROOM_CODE;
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
  return mapped || DEFAULT_ROOM_CODE;
}

export function getRoomCodeFromUrl(): string | null {
  if (typeof window === 'undefined') return null;
  try {
    const params = new URLSearchParams(window.location.search);
    const oda = params.get('oda');
    if (!oda || !oda.trim()) return null;
    return normalizeRoomCode(oda);
  } catch {
    return null;
  }
}

export function buildRoomShareUrl(roomCode: string): string {
  const normalized = normalizeRoomCode(roomCode);
  if (typeof window === 'undefined') {
    return `?oda=${encodeURIComponent(normalized)}`;
  }
  const url = new URL(window.location.href);
  url.searchParams.set('oda', normalized);
  return url.toString();
}

export function syncRoomCodeToUrl(roomCode: string): void {
  if (typeof window === 'undefined') return;
  try {
    const normalized = normalizeRoomCode(roomCode);
    const url = new URL(window.location.href);
    if (url.searchParams.get('oda') !== normalized) {
      url.searchParams.set('oda', normalized);
      window.history.replaceState({}, '', url.toString());
    }
  } catch {
    // Ignore history API restrictions
  }
}

function readLocalRoomMap(): Record<string, StudentRecord[]> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(LOCAL_ROOMS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object'
      ? (parsed as Record<string, StudentRecord[]>)
      : {};
  } catch {
    return {};
  }
}

function writeLocalRoomMap(map: Record<string, StudentRecord[]>): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(LOCAL_ROOMS_KEY, JSON.stringify(map));
  } catch {
    // Ignore quota errors
  }
}

export function readLocalRoomRecords(roomCode: string): StudentRecord[] {
  const normalized = normalizeRoomCode(roomCode);
  const map = readLocalRoomMap();
  const list = map[normalized];
  return Array.isArray(list) ? list : [];
}

export function cacheLocalRoomRecords(
  roomCode: string,
  students: StudentRecord[]
): void {
  const normalized = normalizeRoomCode(roomCode);
  const map = readLocalRoomMap();
  map[normalized] = students;
  writeLocalRoomMap(map);
}

export function upsertLocalRoomRecord(record: StudentRecord): StudentRecord[] {
  const normalized = normalizeRoomCode(record.roomCode);
  const map = readLocalRoomMap();
  const existingList = Array.isArray(map[normalized]) ? [...map[normalized]] : [];
  const idx = existingList.findIndex((s) => s.studentId === record.studentId);
  const normalizedRecord: StudentRecord = { ...record, roomCode: normalized };

  if (idx >= 0) {
    existingList[idx] = {
      ...existingList[idx],
      ...normalizedRecord,
      joinedAt: existingList[idx].joinedAt || normalizedRecord.joinedAt,
    };
  } else {
    existingList.push(normalizedRecord);
  }

  map[normalized] = existingList;
  writeLocalRoomMap(map);
  return existingList;
}

export interface FetchLeaderboardResult {
  mode: 'server' | 'local';
  roomCode: string;
  students: StudentRecord[];
}

export async function fetchLeaderboard(
  roomCode: string
): Promise<FetchLeaderboardResult> {
  const normalized = normalizeRoomCode(roomCode);
  try {
    const res = await fetch(
      `/api/leaderboard?room=${encodeURIComponent(normalized)}`,
      {
        method: 'GET',
        cache: 'no-store',
        headers: { Accept: 'application/json' },
      }
    );
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = (await res.json()) as {
      mode?: string;
      roomCode?: string;
      students?: StudentRecord[];
    };
    if (Array.isArray(data.students)) {
      cacheLocalRoomRecords(normalized, data.students);
      return {
        mode: 'server',
        roomCode: normalized,
        students: data.students,
      };
    }
    throw new Error('Invalid leaderboard payload');
  } catch {
    return {
      mode: 'local',
      roomCode: normalized,
      students: readLocalRoomRecords(normalized),
    };
  }
}

export interface SyncStudentResult {
  mode: 'server' | 'local';
  students: StudentRecord[];
}

export async function syncStudentRecord(
  record: StudentRecord
): Promise<SyncStudentResult> {
  const normalized = normalizeRoomCode(record.roomCode);
  const payload: StudentRecord = { ...record, roomCode: normalized };
  const localStudents = upsertLocalRoomRecord(payload);

  try {
    const res = await fetch('/api/sync', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = (await res.json()) as {
      ok?: boolean;
      students?: StudentRecord[];
    };
    if (data.ok && Array.isArray(data.students)) {
      cacheLocalRoomRecords(normalized, data.students);
      return {
        mode: 'server',
        students: data.students,
      };
    }
    throw new Error('Invalid sync payload');
  } catch {
    return {
      mode: 'local',
      students: localStudents,
    };
  }
}

export function beaconSyncStudentRecord(record: StudentRecord): void {
  const normalized = normalizeRoomCode(record.roomCode);
  const payload: StudentRecord = { ...record, roomCode: normalized };
  upsertLocalRoomRecord(payload);

  if (typeof navigator === 'undefined' || typeof navigator.sendBeacon !== 'function') {
    return;
  }
  try {
    const blob = new Blob([JSON.stringify(payload)], {
      type: 'application/json',
    });
    navigator.sendBeacon('/api/sync', blob);
  } catch {
    // Ignore beacon errors on unload
  }
}
