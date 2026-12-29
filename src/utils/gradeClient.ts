// Client wrapper for POST /api/grade (Gemini 2.5 Flash AI Teacher with graceful local fallback)

export interface ShortAnswerAIRequest {
  subjectName: string;
  prompt: string;
  studentAnswer: string;
  acceptedAnswers: string[];
  explanation?: string;
}

export interface ShortAnswerAIResponse {
  source: 'gemini' | 'fallback';
  reason?: 'no_key' | 'quota_exceeded' | 'error' | 'timeout';
  isCorrect?: boolean;
  feedback?: string;
}

export interface ExamBatchQuestionInput {
  id: string;
  prompt: string;
  points: number;
  modelAnswer: string;
  rubricItems?: { label: string; points: number }[];
  studentAnswer: string;
}

export interface ExamBatchItemResult {
  id: string;
  score: number;
  rubricChecks?: boolean[];
  feedback: string;
}

export interface ExamBatchAIResponse {
  source: 'gemini' | 'fallback';
  reason?: 'no_key' | 'quota_exceeded' | 'error' | 'timeout';
  results?: ExamBatchItemResult[];
}

async function postGradeApi<T extends { source: 'gemini' | 'fallback'; reason?: string }>(
  payload: unknown,
  timeoutMs: number
): Promise<T | { source: 'fallback'; reason: 'error' | 'timeout' }> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), timeoutMs);

  try {
    const res = await fetch('/api/grade', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    if (res.status === 429) {
      return { source: 'fallback', reason: 'quota_exceeded' } as T;
    }

    if (!res.ok) {
      return { source: 'fallback', reason: 'error' };
    }

    const data = (await res.json()) as Partial<T>;
    if (data && (data.source === 'gemini' || data.source === 'fallback')) {
      return data as T;
    }

    return { source: 'fallback', reason: 'error' };
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') {
      return { source: 'fallback', reason: 'timeout' };
    }
    return { source: 'fallback', reason: 'error' };
  } finally {
    window.clearTimeout(timer);
  }
}

export async function gradeShortAnswerWithAI(
  req: ShortAnswerAIRequest
): Promise<ShortAnswerAIResponse> {
  const result = await postGradeApi<ShortAnswerAIResponse>(
    {
      mode: 'short_answer',
      subjectName: req.subjectName,
      prompt: req.prompt,
      studentAnswer: req.studentAnswer,
      acceptedAnswers: req.acceptedAnswers,
      explanation: req.explanation ?? '',
    },
    17_000
  );

  if (result.source === 'gemini' && typeof result.isCorrect === 'boolean') {
    return {
      source: 'gemini',
      isCorrect: result.isCorrect,
      feedback: typeof result.feedback === 'string' ? result.feedback : '',
    };
  }

  return {
    source: 'fallback',
    reason: result.reason ?? 'error',
  };
}

export async function gradeExamBatchWithAI(
  subjectName: string,
  questions: ExamBatchQuestionInput[]
): Promise<ExamBatchAIResponse> {
  if (questions.length === 0) {
    return { source: 'gemini', results: [] };
  }

  const result = await postGradeApi<ExamBatchAIResponse>(
    {
      mode: 'exam_batch',
      subjectName,
      questions,
    },
    28_000
  );

  if (result.source === 'gemini' && Array.isArray(result.results)) {
    return {
      source: 'gemini',
      results: result.results,
    };
  }

  return {
    source: 'fallback',
    reason: result.reason ?? 'error',
  };
}
