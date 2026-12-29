// Netlify Functions v2 endpoint for /api/grade
// Uses Gemini Flash via native fetch (zero extra npm dependencies)
// Auto-discovers active Gemini Flash models if an alias/model retires,
// filters out thought parts, and falls back cleanly on missing key, quota (429), timeout, or error.

const GEMINI_API_BASE = 'https://generativelanguage.googleapis.com/v1beta';
const DEFAULT_MODELS = ['gemini-2.5-flash-lite', 'gemini-2.5-flash', 'gemini-flash-lite-latest', 'gemini-flash-latest'];

let cachedModel = null;
let cachedDiscoveredModels = null;

const TEACHER_SYSTEM_INSTRUCTION =
  '7. sınıf öğrencisine destekleyici, adil bir Türk öğretmen gibi davran. ' +
  'Birebir aynı cümleyi ASLA bekleme; öğrenci kendi cümleleriyle doğru mantığı/anlamı verdiyse tam veya adil kısmi puan ver. ' +
  'Türkçe karakter eksiklerini (c/ç, g/ğ, i/ı, o/ö, s/ş, u/ü) ve küçük yazım hatalarını tolere et. ' +
  'Sadece istenen JSON formatında yanıt ver.';

function jsonResponse(payload, status = 200) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

function getApiKey() {
  try {
    if (
      typeof globalThis !== 'undefined' &&
      globalThis.Netlify &&
      globalThis.Netlify.env &&
      typeof globalThis.Netlify.env.get === 'function'
    ) {
      const val = globalThis.Netlify.env.get('GEMINI_API_KEY');
      if (val && val.trim()) return val.trim();
    }
  } catch {
    // Ignore Netlify env lookup error outside Netlify runtime
  }
  if (typeof process !== 'undefined' && process.env && process.env.GEMINI_API_KEY) {
    return process.env.GEMINI_API_KEY.trim();
  }
  return '';
}

function extractJsonText(rawText) {
  if (typeof rawText !== 'string') return '';
  let text = rawText.trim();
  if (text.startsWith('```')) {
    text = text.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '').trim();
  }
  const firstBrace = text.indexOf('{');
  const lastBrace = text.lastIndexOf('}');
  if (firstBrace !== -1 && lastBrace > firstBrace) {
    return text.slice(firstBrace, lastBrace + 1);
  }
  return text;
}

async function discoverFlashModels(apiKey, signal) {
  if (Array.isArray(cachedDiscoveredModels) && cachedDiscoveredModels.length > 0) {
    return cachedDiscoveredModels;
  }
  try {
    const res = await fetch(`${GEMINI_API_BASE}/models?pageSize=100`, {
      method: 'GET',
      headers: { 'x-goog-api-key': apiKey },
      signal,
    });
    if (!res.ok) return [];
    const data = await res.json();
    const models = Array.isArray(data?.models) ? data.models : [];
    const candidates = models
      .filter((m) => {
        const methods = Array.isArray(m?.supportedGenerationMethods)
          ? m.supportedGenerationMethods
          : [];
        if (!methods.includes('generateContent')) return false;
        const id = String(m?.name || '').replace(/^models\//, '').toLowerCase();
        if (!id.includes('gemini')) return false;
        if (
          /image|audio|tts|embed|vision|video|robotics|computer-use|live|aqa|bison|gecko|learnlm|gemma/i.test(
            id
          )
        ) {
          return false;
        }
        return id.includes('flash');
      })
      .map((m) => String(m.name).replace(/^models\//, ''));

    // Prefer flash-latest / stable flash / flash-lite, newest first
    candidates.sort((a, b) => {
      const score = (id) => {
        let s = 0;
        if (id.includes('latest')) s += 50;
        if (!id.includes('preview') && !id.includes('exp')) s += 20;
        if (id.includes('flash-lite')) s += 5;
        const ver = id.match(/gemini-(\d+(?:\.\d+)?)/);
        if (ver) s += parseFloat(ver[1]) * 10;
        return s;
      };
      return score(b) - score(a);
    });

    cachedDiscoveredModels = candidates.slice(0, 4);
    return cachedDiscoveredModels;
  } catch {
    return [];
  }
}

async function callSingleGeminiModel(apiKey, modelId, promptText, parentSignal, disableThinking = true, perAttemptMs = 7000) {
  const endpoint = `${GEMINI_API_BASE}/models/${encodeURIComponent(modelId)}:generateContent`;
  const generationConfig = {
    temperature: 0.2,
    responseMimeType: 'application/json',
    ...(disableThinking ? { thinkingConfig: { thinkingBudget: 0 } } : {}),
  };

  const startedAt = Date.now();
  const attemptController = new AbortController();
  const onParentAbort = () => attemptController.abort();
  if (parentSignal.aborted) attemptController.abort();
  else parentSignal.addEventListener('abort', onParentAbort, { once: true });
  const attemptTimer = setTimeout(() => attemptController.abort(), perAttemptMs);

  let res;
  try {
    res = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': apiKey,
      },
      body: JSON.stringify({
        systemInstruction: {
          parts: [{ text: TEACHER_SYSTEM_INSTRUCTION }],
        },
        contents: [
          {
            role: 'user',
            parts: [{ text: promptText }],
          },
        ],
        generationConfig,
      }),
      signal: attemptController.signal,
    });
  } catch (err) {
    clearTimeout(attemptTimer);
    parentSignal.removeEventListener('abort', onParentAbort);
    const ms = Date.now() - startedAt;
    const isAbort = err && err.name === 'AbortError';
    return {
      ok: false,
      status: 0,
      reason: isAbort ? 'timeout' : 'error',
      ms,
      err: isAbort ? 'attempt_timeout' : String(err?.message || err).slice(0, 120),
    };
  } finally {
    clearTimeout(attemptTimer);
    parentSignal.removeEventListener('abort', onParentAbort);
  }

  const ms = Date.now() - startedAt;

  if (res.status === 429) {
    return { ok: false, status: 429, reason: 'quota_exceeded', ms, err: '429_quota' };
  }
  if (!res.ok) {
    let errText = '';
    try {
      errText = (await res.text()).slice(0, 240);
    } catch {
      // ignore
    }
    if (res.status === 400 && disableThinking && /thinking/i.test(errText)) {
      return callSingleGeminiModel(apiKey, modelId, promptText, parentSignal, false, perAttemptMs);
    }
    console.error(`[grade-answer] Gemini ${modelId} HTTP ${res.status}: ${errText}`);
    return { ok: false, status: res.status, reason: 'error', ms, err: errText.slice(0, 160) };
  }

  const data = await res.json();
  const parts = Array.isArray(data?.candidates?.[0]?.content?.parts)
    ? data.candidates[0].content.parts
    : [];
  const answerParts = parts.filter((p) => !p?.thought && typeof p?.text === 'string');
  const candidateText = (answerParts.length > 0 ? answerParts : parts)
    .map((p) => (typeof p?.text === 'string' ? p.text : ''))
    .join('');

  const cleaned = extractJsonText(candidateText);
  if (!cleaned) {
    console.error(`[grade-answer] Gemini ${modelId} returned empty text`);
    return { ok: false, status: 200, reason: 'error', ms, err: 'empty_text' };
  }

  try {
    const parsed = JSON.parse(cleaned);
    return { ok: true, data: parsed, model: modelId, ms };
  } catch {
    console.error(`[grade-answer] Gemini ${modelId} invalid JSON: ${cleaned.slice(0, 200)}`);
    return { ok: false, status: 200, reason: 'error', ms, err: 'invalid_json' };
  }
}

async function callGeminiJson(apiKey, promptText, timeoutMs) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  const attempts = [];

  try {
    const tried = new Set();
    const initialQueue = cachedModel
      ? [cachedModel, ...DEFAULT_MODELS.filter((m) => m !== cachedModel)]
      : [...DEFAULT_MODELS];

    let sawQuota = false;
    const perAttemptMs = Math.min(8000, Math.max(5000, Math.floor(timeoutMs * 0.45)));

    for (const modelId of initialQueue) {
      if (controller.signal.aborted) break;
      tried.add(modelId);
      const res = await callSingleGeminiModel(apiKey, modelId, promptText, controller.signal, true, perAttemptMs);
      attempts.push({ model: modelId, ok: res.ok, status: res.status ?? 200, ms: res.ms, err: res.err });
      if (res.ok) {
        cachedModel = modelId;
        return { ...res, attempts };
      }
      if (res.reason === 'quota_exceeded') {
        sawQuota = true;
      }
      if (res.status === 401 || res.status === 403) {
        return { ok: false, reason: 'error', attempts };
      }
    }

    // Auto-discover currently active Flash models on this API key if default aliases failed
    if (!controller.signal.aborted) {
      const discovered = await discoverFlashModels(apiKey, controller.signal);
      for (const modelId of discovered) {
        if (controller.signal.aborted || tried.has(modelId)) continue;
        tried.add(modelId);
        const res = await callSingleGeminiModel(apiKey, modelId, promptText, controller.signal, true, perAttemptMs);
        attempts.push({ model: modelId, ok: res.ok, status: res.status ?? 200, ms: res.ms, err: res.err });
        if (res.ok) {
          cachedModel = modelId;
          return { ...res, attempts };
        }
        if (res.reason === 'quota_exceeded') {
          sawQuota = true;
        }
      }
    }

    return { ok: false, reason: controller.signal.aborted ? 'timeout' : sawQuota ? 'quota_exceeded' : 'error', attempts };
  } catch (err) {
    if (err && err.name === 'AbortError') {
      return { ok: false, reason: 'timeout', attempts };
    }
    console.error('[grade-answer] unexpected error:', err?.message || err);
    return { ok: false, reason: 'error', attempts };
  } finally {
    clearTimeout(timer);
  }
}

function buildShortAnswerPrompt(body) {
  const subjectName = String(body.subjectName || '7. Sınıf').slice(0, 60);
  const prompt = String(body.prompt || '').slice(0, 1200);
  const studentAnswer = String(body.studentAnswer || '').slice(0, 400);
  const acceptedAnswers = Array.isArray(body.acceptedAnswers)
    ? body.acceptedAnswers.slice(0, 12).map((a) => String(a).slice(0, 160))
    : [];
  const explanation = String(body.explanation || '').slice(0, 500);

  return [
    `Ders: ${subjectName}`,
    `Soru: ${prompt}`,
    `Kabul edilen örnek cevaplar: ${JSON.stringify(acceptedAnswers)}`,
    explanation ? `Kısa açıklama: ${explanation}` : '',
    `Öğrencinin cevabı: "${studentAnswer}"`,
    '',
    'Değerlendirme kuralları:',
    '- Öğrenci kendi cümlesiyle, eş anlamlısıyla, birim yazım farkıyla veya küçük yazım hatasıyla doğru anlamı verdiyse isCorrect = true yap.',
    '- Kavramsal olarak yanlış, zıt/olumsuz anlamlı veya farklı sayısal değer içeren cevapları isCorrect = false yap.',
    '- feedback alanına öğrenciye yönelik 1-2 cümlelik sıcak, anlaşılır Türkçe öğretmen yorumu yaz.',
    '',
    'Sadece şu JSON şemasını döndür:',
    '{ "isCorrect": boolean, "feedback": string }',
  ]
    .filter(Boolean)
    .join('\n');
}

function buildExamBatchPrompt(body) {
  const subjectName = String(body.subjectName || '7. Sınıf').slice(0, 60);
  const questions = Array.isArray(body.questions) ? body.questions.slice(0, 15) : [];

  const compactQuestions = questions.map((q) => ({
    id: String(q.id || ''),
    points: Number(q.points) || 0,
    prompt: String(q.prompt || '').slice(0, 900),
    modelAnswer: String(q.modelAnswer || '').slice(0, 900),
    rubricItems: Array.isArray(q.rubricItems)
      ? q.rubricItems.map((r) => ({
          label: String(r?.label || '').slice(0, 200),
          points: Number(r?.points) || 0,
        }))
      : [],
    studentAnswer: String(q.studentAnswer || '').slice(0, 900),
  }));

  return [
    `Ders: ${subjectName} (7. Sınıf 1. Dönem 2. Yazılı)`,
    'Aşağıdaki açık uçlu / kısa cevaplı yazılı sorularını tek seferde adil biçimde puanla.',
    'Kurallar:',
    '- Öğrenci boş bıraktıysa veya alakasız yazdıysa score = 0 ve tüm rubricChecks = false olsun.',
    '- Öğrenci kendi cümleleriyle doğru mantığı ve temel noktaları verdiyse birebir aynı ifadeyi arama, tam veya adil kısmi puan ver.',
    '- Her soru için rubricItems dizisi boş değilse, rubricChecks dizisi TAM OLARAK rubricItems uzunluğunda boolean değerler içermeli ve score, true olan rubricItems puanlarının toplamına eşit olmalı (0 ile points arasında).',
    '- Her soru için feedback alanında 1-2 cümlelik motive edici, net Türkçe öğretmen geri bildirimi yaz.',
    '',
    'Sorular:',
    JSON.stringify(compactQuestions),
    '',
    'Sadece şu JSON şemasını döndür:',
    '{ "results": [ { "id": string, "score": number, "rubricChecks": boolean[], "feedback": string } ] }',
  ].join('\n');
}

function clamp(val, min, max) {
  return Math.max(min, Math.min(max, val));
}

export default async function handler(req) {
  if (req.method === 'OPTIONS') {
    return new Response(null, { status: 204 });
  }

  if (req.method !== 'POST') {
    return jsonResponse({ source: 'fallback', reason: 'error' }, 405);
  }

  const apiKey = getApiKey();
  if (!apiKey) {
    return jsonResponse({ source: 'fallback', reason: 'no_key' }, 200);
  }

  let body;
  try {
    body = await req.json();
  } catch {
    return jsonResponse({ source: 'fallback', reason: 'error' }, 200);
  }

  if (body?.mode === 'short_answer') {
    const promptText = buildShortAnswerPrompt(body);
    const result = await callGeminiJson(apiKey, promptText, 15_000);
    if (!result.ok) {
      return jsonResponse(
        {
          source: 'fallback',
          reason: result.reason,
          ...(body?.diag ? { diag: result.attempts } : {}),
        },
        200
      );
    }

    const parsed = result.data;
    if (typeof parsed?.isCorrect !== 'boolean') {
      return jsonResponse({ source: 'fallback', reason: 'error' }, 200);
    }

    const feedback =
      typeof parsed.feedback === 'string' && parsed.feedback.trim()
        ? parsed.feedback.trim().slice(0, 320)
        : parsed.isCorrect
        ? 'Harika! Cevabın anlamca doğru.'
        : 'Cevabın beklenen anlamla tam örtüşmüyor, açıklamaya göz atalım.';

    return jsonResponse(
      {
        source: 'gemini',
        isCorrect: parsed.isCorrect,
        feedback,
      },
      200
    );
  }

  if (body?.mode === 'exam_batch') {
    const inputQuestions = Array.isArray(body.questions)
      ? body.questions.slice(0, 15)
      : [];

    if (inputQuestions.length === 0) {
      return jsonResponse({ source: 'gemini', results: [] }, 200);
    }

    const promptText = buildExamBatchPrompt(body);
    const result = await callGeminiJson(apiKey, promptText, 25_000);
    if (!result.ok) {
      return jsonResponse({ source: 'fallback', reason: result.reason }, 200);
    }

    const rawResults = Array.isArray(result.data?.results)
      ? result.data.results
      : null;
    if (!rawResults) {
      return jsonResponse({ source: 'fallback', reason: 'error' }, 200);
    }

    const byId = new Map();
    for (const item of rawResults) {
      if (item && typeof item.id === 'string') {
        byId.set(item.id, item);
      }
    }

    const validatedResults = [];
    for (const q of inputQuestions) {
      const qId = String(q.id || '');
      const maxPts = Math.max(0, Number(q.points) || 0);
      const aiItem = byId.get(qId);
      if (!aiItem) continue;

      const rubricItems = Array.isArray(q.rubricItems) ? q.rubricItems : [];
      let rubricChecks;
      let score = clamp(Math.round(Number(aiItem.score) || 0), 0, maxPts);

      if (rubricItems.length > 0) {
        if (
          Array.isArray(aiItem.rubricChecks) &&
          aiItem.rubricChecks.length === rubricItems.length
        ) {
          rubricChecks = aiItem.rubricChecks.map((v) => Boolean(v));
          const rubricSum = rubricItems.reduce(
            (sum, r, i) => sum + (rubricChecks[i] ? Number(r.points) || 0 : 0),
            0
          );
          score = clamp(Math.round(rubricSum), 0, maxPts);
        } else {
          // Derive consistent rubric checks from clamped score if Gemini omitted or mismatched length
          let remaining = score;
          rubricChecks = rubricItems.map((r) => {
            const pts = Number(r.points) || 0;
            if (remaining >= pts && pts > 0) {
              remaining -= pts;
              return true;
            }
            return false;
          });
        }
      }

      const feedback =
        typeof aiItem.feedback === 'string' && aiItem.feedback.trim()
          ? aiItem.feedback.trim().slice(0, 360)
          : score >= maxPts
          ? 'Tebrikler! Temel noktaları doğru ifade ettin.'
          : score > 0
          ? 'Güzel başlangıç! Örnek cevaptaki eksik kısımları inceleyebilirsin.'
          : 'Bu soruda beklenen temel ifadeler eksik kalmış, örnek cevaba göz atalım.';

      validatedResults.push({
        id: qId,
        score,
        ...(rubricChecks ? { rubricChecks } : {}),
        feedback,
      });
    }

    if (validatedResults.length === 0) {
      return jsonResponse({ source: 'fallback', reason: 'error' }, 200);
    }

    return jsonResponse(
      {
        source: 'gemini',
        results: validatedResults,
      },
      200
    );
  }

  return jsonResponse({ source: 'fallback', reason: 'error' }, 200);
}

export const config = {
  path: ['/api/grade'],
};
