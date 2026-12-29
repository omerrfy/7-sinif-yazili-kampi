// Flexible local evaluator for Turkish & English 7th grade answers
// Handles Turkish ASCII folding, math/unit equivalence, word containment, typo tolerance,
// negation guards, and keyword/number pre-grading for open-ended MEB exam questions.

export interface ShortAnswerEvalResult {
  isCorrect: boolean;
  matchQuality: 'exact' | 'flexible' | 'fuzzy' | 'none';
  matchedTarget?: string;
  reason?: string;
}

export interface OpenEndedLocalEvalResult {
  suggestedScore: number;
  rubricChecks: boolean[];
  feedback: string;
  mode: 'local';
}

const FRACTION_MAP: Record<string, string> = {
  '½': '1/2',
  '¼': '1/4',
  '¾': '3/4',
  '⅓': '1/3',
  '⅔': '2/3',
  '⅕': '1/5',
  '⅖': '2/5',
  '⅗': '3/5',
  '⅘': '4/5',
  '⅙': '1/6',
  '⅚': '5/6',
  '⅛': '1/8',
  '⅜': '3/8',
  '⅝': '5/8',
  '⅞': '7/8',
};

const SUPERSCRIPT_MAP: Record<string, string> = {
  '⁰': '0',
  '¹': '1',
  '²': '2',
  '³': '3',
  '⁴': '4',
  '⁵': '5',
  '⁶': '6',
  '⁷': '7',
  '⁸': '8',
  '⁹': '9',
};

const ENGLISH_CONTRACTIONS: Array<[RegExp, string]> = [
  [/\bshouldn't\b/g, 'should not'],
  [/\bdidn't\b/g, 'did not'],
  [/\bdoesn't\b/g, 'does not'],
  [/\bdon't\b/g, 'do not'],
  [/\bcan't\b/g, 'can not'],
  [/\bcannot\b/g, 'can not'],
  [/\bwon't\b/g, 'will not'],
  [/\bisn't\b/g, 'is not'],
  [/\baren't\b/g, 'are not'],
  [/\bwasn't\b/g, 'was not'],
  [/\bweren't\b/g, 'were not'],
  [/\bhaven't\b/g, 'have not'],
  [/\bhasn't\b/g, 'has not'],
];

const TURKISH_NEGATIONS = [
  'degil',
  'degildir',
  'yoktur',
  'olmaz',
  'olamaz',
  'yanlis',
  'yanlistir',
  'hayir',
];

const ENGLISH_NEGATIONS = ['not', 'never', 'no'];

// Canonical unit families for safe numeric + unit comparison
const UNIT_ALIASES: Array<{ pattern: RegExp; canonical: string }> = [
  { pattern: /\b(santimetre\s*kup|cm\s*3|cc)\b/g, canonical: 'cm3' },
  { pattern: /\b(desimetre\s*kup|dm\s*3)\b/g, canonical: 'dm3' },
  { pattern: /\b(metre\s*kup|m\s*3)\b/g, canonical: 'm3' },
  { pattern: /\b(milimetre\s*kup|mm\s*3)\b/g, canonical: 'mm3' },
  { pattern: /\b(santimetre\s*kare|cm\s*2)\b/g, canonical: 'cm2' },
  { pattern: /\b(desimetre\s*kare|dm\s*2)\b/g, canonical: 'dm2' },
  { pattern: /\b(metre\s*kare|m\s*2)\b/g, canonical: 'm2' },
  { pattern: /\b(milimetre\s*kare|mm\s*2)\b/g, canonical: 'mm2' },
  { pattern: /\b(mililitre|mililitredir|ml)\b/g, canonical: 'ml' },
  { pattern: /\b(santilitre|santilitredir|cl)\b/g, canonical: 'cl' },
  { pattern: /\b(desilitre|dl)\b/g, canonical: 'dl' },
  { pattern: /\b(litre|litredir|lt|l)\b/g, canonical: 'l' },
  { pattern: /\b(kilogram|kg)\b/g, canonical: 'kg' },
  { pattern: /\b(gram|gr|g)\b/g, canonical: 'g' },
  { pattern: /\b(kilometre|km)\b/g, canonical: 'km' },
  { pattern: /\b(santimetre|cm)\b/g, canonical: 'cm' },
  { pattern: /\b(milimetre|mm)\b/g, canonical: 'mm' },
  { pattern: /\b(desimetre|dm)\b/g, canonical: 'dm' },
  { pattern: /\b(metre|m)\b/g, canonical: 'm' },
  { pattern: /\b(birimkup|br3|birim\s*kup)\b/g, canonical: 'br3' },
  { pattern: /\b(derece|°c|c)\b/g, canonical: 'deg' },
];

// Equivalent unit pairs in 7th grade math (1 dm³ = 1 L, 1 cm³ = 1 mL)
const EQUIVALENT_UNITS: Record<string, string> = {
  dm3: 'l',
  cm3: 'ml',
};

const STOP_AND_META_WORDS = new Set([
  // Turkish stop words
  've', 'veya', 'ile', 'icin', 'gibi', 'ama', 'fakat', 'ancak', 'cunku', 'daha',
  'cok', 'az', 'bir', 'bu', 'su', 'o', 'da', 'de', 'ki', 'mi', 'mu', 'ise',
  'olan', 'olarak', 'kadar', 'gore', 'uzere', 'hem', 'ya', 'her', 'tum', 'butun',
  'sonra', 'once', 'icin', 'olan', 'olur', 'oldu', 'oldugu', 'vardir', 'yoktur',
  'yani', 'bunun', 'buna', 'bunu', 'bunlar', 'onun', 'ona', 'onu', 'onlar',
  'kendi', 'kadar', 'icinde', 'uzerinde', 'arasinda', 'tarafindan', 'ayrica',
  'farkli', 'ayni', 'baska', 'bazi', 'hic', 'nasil', 'neden', 'nicin', 'hangi',
  // Turkish generic rubric meta-words
  'dogru', 'hesaplama', 'hesaplayabilme', 'belirtme', 'belirleme', 'yazma',
  'yazabilme', 'aciklama', 'aciklayabilme', 'bulunma', 'bulma', 'ifade', 'etme',
  'sonuc', 'sonucu', 'puan', 'kullanma', 'kullanarak', 'ornek', 'verme',
  'gosterme', 'tespit', 'secme', 'uygun', 'sekilde', 'tam', 'eksiksiz', 'kurma',
  'cevap', 'cevaplama', 'soru', 'metin', 'metinden', 'metne', 'metindeki',
  'cumle', 'cumleyle', 'cumlelerle', 'adim', 'islem', 'islemi', 'yapma',
  'olusturma', 'anlamli', 'mantikli', 'gerekce', 'gerekcelendirme', 'nedenini',
  'sonucunu', 'birimi', 'birimini', 'yazimi', 'duzgun', 'anlatim', 'icerik',
  // English stop/meta words
  'the', 'and', 'for', 'with', 'that', 'this', 'from', 'are', 'was', 'were',
  'have', 'has', 'had', 'into', 'about', 'your', 'their', 'there', 'they',
  'them', 'then', 'than', 'very', 'also', 'can', 'will', 'would', 'could',
  'sentence', 'sentences', 'correct', 'correctly', 'answer', 'write', 'using',
  'example', 'mention', 'text', 'simple', 'short', 'about', 'give', 'explain',
]);

export function foldTurkishAscii(input: string): string {
  return input
    .replace(/İ/g, 'i')
    .replace(/I/g, 'i')
    .replace(/ı/g, 'i')
    .replace(/[çÇ]/g, 'c')
    .replace(/[ğĞ]/g, 'g')
    .replace(/[öÖ]/g, 'o')
    .replace(/[şŞ]/g, 's')
    .replace(/[üÜ]/g, 'u')
    .replace(/[âÂ]/g, 'a')
    .replace(/[îÎ]/g, 'i')
    .replace(/[ûÛ]/g, 'u')
    .replace(/\u0307/g, '')
    .toLowerCase();
}

function normalizeUnicodeMath(input: string): string {
  let out = input
    .replace(/[−–—]/g, '-')
    .replace(/[’‘`´]/g, "'")
    .replace(/[×·]/g, '*')
    .replace(/÷/g, '/');

  for (const [k, v] of Object.entries(FRACTION_MAP)) {
    out = out.split(k).join(` ${v} `);
  }
  for (const [k, v] of Object.entries(SUPERSCRIPT_MAP)) {
    out = out.split(k).join(v);
  }

  // Normalize caret unit exponents (e.g. "294 cm^2", "294cm^2", "480 cm ^ 3")
  out = out.replace(/(?<![a-zA-Z])(cm|dm|mm|m|br)\s*\^\s*([23])\b/gi, '$1$2');

  // Strip Turkish thousands separators without mangling 3-decimal values like 0.125
  let prevOut = '';
  while (out !== prevOut) {
    prevOut = out;
    out = out.replace(/(?<![\d.])([1-9]\d{0,2})\.(\d{3})(?!\d)/g, '$1$2');
  }

  // Convert Turkish decimal comma to dot (e.g. 0,4 -> 0.4, 0,125 -> 0.125)
  out = out.replace(/(\d),(\d)/g, '$1.$2');

  return out;
}

function normalizeClean(input: string, locale: 'tr-TR' | 'en-US' = 'tr-TR'): string {
  const mathNorm = normalizeUnicodeMath(input.trim());
  const lowered =
    locale === 'en-US'
      ? mathNorm.toLocaleLowerCase('en-US')
      : mathNorm.toLocaleLowerCase('tr-TR');
  return lowered
    .replace(/(?<!\d)\.|\.(?!\d)/g, ' ')
    .replace(/[,!?;:"()[\]{}…^]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function normalizeFolded(input: string): string {
  let folded = foldTurkishAscii(normalizeUnicodeMath(input.trim()));
  for (const [re, rep] of ENGLISH_CONTRACTIONS) {
    folded = folded.replace(re, rep);
  }
  return folded
    .replace(/(?<!\d)\.|\.(?!\d)/g, ' ')
    .replace(/['"`,!?;:()[\]{}…°^]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function tokenizeFolded(input: string): string[] {
  const clean = normalizeFolded(input);
  if (!clean) return [];
  return clean.split(/\s+/).filter(Boolean);
}

function hasExtraNegation(
  studentFolded: string,
  targetFolded: string,
  locale: 'tr-TR' | 'en-US'
): boolean {
  const studentTokens = new Set(studentFolded.split(/\s+/).filter(Boolean));
  const targetTokens = new Set(targetFolded.split(/\s+/).filter(Boolean));

  for (const neg of TURKISH_NEGATIONS) {
    if (studentTokens.has(neg) && !targetTokens.has(neg)) {
      return true;
    }
  }
  if (locale === 'en-US') {
    for (const neg of ENGLISH_NEGATIONS) {
      if (studentTokens.has(neg) && !targetTokens.has(neg)) {
        return true;
      }
    }
  } else {
    // Also protect English prompts answered inside Turkish locale (e.g. "should" vs "should not")
    if (studentTokens.has('not') && !targetTokens.has('not')) {
      return true;
    }
  }
  return false;
}

interface ParsedNumberInfo {
  raw: string;
  value: number;
}

function stripPowerUnitDigits(folded: string): string {
  return folded
    .replace(/(\d)(cm|dm|mm|m|lt|ml|cl|dl|l|kg|gr|g|br|sise|adet|tane|tl|dk)/g, '$1 $2')
    .replace(/\b(cm|dm|mm|m|br)\s*([23])\b/g, '$1pow$2');
}

function extractNumbers(folded: string): ParsedNumberInfo[] {
  const prepped = stripPowerUnitDigits(folded);
  const results: ParsedNumberInfo[] = [];

  // Match signed fractions first (e.g., -3/4, 5/12) or signed decimals/integers
  const tokenRegex = /(?<![a-z0-9/])-?\d+(?:\.\d+)?(?:\/-?\d+(?:\.\d+)?)?/g;
  const matches = prepped.match(tokenRegex);
  if (!matches) return results;

  for (const m of matches) {
    if (m.includes('/')) {
      const [numStr, denStr] = m.split('/');
      const num = Number(numStr);
      const den = Number(denStr);
      if (Number.isFinite(num) && Number.isFinite(den) && den !== 0) {
        results.push({ raw: m, value: num / den });
      }
    } else {
      const val = Number(m);
      if (Number.isFinite(val)) {
        results.push({ raw: m, value: val });
      }
    }
  }
  return results;
}

function extractUnits(folded: string): string[] {
  // Separate glued number+unit like "60lt", "294cm2", "2800ml"
  const spaced = folded.replace(/(\d)([a-z])/g, '$1 $2');
  const found = new Set<string>();
  for (const { pattern, canonical } of UNIT_ALIASES) {
    pattern.lastIndex = 0;
    if (pattern.test(spaced)) {
      found.add(EQUIVALENT_UNITS[canonical] ?? canonical);
    }
  }
  return Array.from(found);
}

function numbersNearlyEqual(a: number, b: number): boolean {
  return Math.abs(a - b) < 1e-6;
}

function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;

  const prev = new Array<number>(b.length + 1);
  const curr = new Array<number>(b.length + 1);

  for (let j = 0; j <= b.length; j++) prev[j] = j;

  for (let i = 1; i <= a.length; i++) {
    curr[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      curr[j] = Math.min(
        prev[j] + 1,
        curr[j - 1] + 1,
        prev[j - 1] + cost
      );
    }
    for (let j = 0; j <= b.length; j++) prev[j] = curr[j];
  }
  return prev[b.length];
}

function maxFuzzyDistance(len: number): number {
  if (len >= 8) return 2;
  if (len >= 5) return 1;
  return 0;
}

function escapeRegExp(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function isNumericTarget(targetFolded: string): boolean {
  const nums = extractNumbers(targetFolded);
  if (nums.length === 0) return false;
  // Remove units FIRST (before stripping numbers so cmpow2/cmpow3 stay intact!)
  const stripped = stripPowerUnitDigits(targetFolded)
    .replace(/\b(cm(?:pow[23])?|dm(?:pow[23])?|mm(?:pow[23])?|m(?:pow[23])?|br(?:pow[23])?|ml|cl|dl|lt|l|kg|gr|g|km|tl|dk|dakika|saat|gun|sise|adet|tane|kutu|kitap|bardak|derece|litre|litredir|mililitre|santilitre|santimetre\s*kare|santimetre\s*kup|desimetre\s*kup|metre\s*kup|birim\s*kup|birim|kup|kat|metre|kilometre|gram)\b/g, '')
    .replace(/-?\d+(?:\.\d+)?(?:\/-?\d+(?:\.\d+)?)?/g, '')
    .trim();
  return stripped.length <= 4;
}

export function evaluateShortAnswerSmart(
  userInput: string,
  acceptedAnswers: string[],
  locale: 'tr-TR' | 'en-US' = 'tr-TR'
): ShortAnswerEvalResult {
  const rawInput = userInput.trim();
  if (!rawInput || acceptedAnswers.length === 0) {
    return { isCorrect: false, matchQuality: 'none' };
  }

  const userClean = normalizeClean(rawInput, locale);
  const userFolded = normalizeFolded(rawInput);
  const userCompact = userFolded.replace(/\s+/g, '');
  const userTokens = tokenizeFolded(rawInput);

  // Pass 1: Exact normalized or ASCII-folded match
  for (const target of acceptedAnswers) {
    const targetClean = normalizeClean(target, locale);
    const targetFolded = normalizeFolded(target);
    const targetCompact = targetFolded.replace(/\s+/g, '');

    if (
      userClean === targetClean ||
      userFolded === targetFolded ||
      (targetCompact.length >= 2 && userCompact === targetCompact)
    ) {
      return {
        isCorrect: true,
        matchQuality: 'exact',
        matchedTarget: target,
        reason: 'Tam eşleşme',
      };
    }
  }

  // Pass 2: Numeric + Unit flexible match
  const userNums = extractNumbers(userFolded);
  const userUnits = extractUnits(userFolded);

  for (const target of acceptedAnswers) {
    const targetFolded = normalizeFolded(target);
    if (!isNumericTarget(targetFolded)) continue;
    if (hasExtraNegation(userFolded, targetFolded, locale)) continue;

    const targetNums = extractNumbers(targetFolded);
    if (targetNums.length === 0 || userNums.length === 0) continue;

    // Require every target number to appear in userNums AND no conflicting different numbers
    const allTargetsMatched = targetNums.every((tn) =>
      userNums.some((un) => numbersNearlyEqual(un.value, tn.value))
    );
    const hasConflictingNumber = userNums.some(
      (un) => !targetNums.some((tn) => numbersNearlyEqual(un.value, tn.value))
    );

    if (!allTargetsMatched || hasConflictingNumber) continue;

    // Check units: if both specify units, they must not conflict
    const targetUnits = extractUnits(targetFolded);
    if (targetUnits.length > 0 && userUnits.length > 0) {
      const unitsCompatible = userUnits.some((uu) => targetUnits.includes(uu));
      if (!unitsCompatible) continue;
    }

    return {
      isCorrect: true,
      matchQuality: 'flexible',
      matchedTarget: target,
      reason: 'Sayısal değer ve birim doğru eşleşti',
    };
  }

  // Pass 3: Word / stem containment inside a longer student phrase
  for (const target of acceptedAnswers) {
    const targetFolded = normalizeFolded(target);
    if (targetFolded.length < 3 || isNumericTarget(targetFolded)) continue;
    if (hasExtraNegation(userFolded, targetFolded, locale)) continue;

    // Multi-word target: clean phrase boundary match
    if (targetFolded.includes(' ')) {
      const phraseRe = new RegExp(`(?:^|\\s)${escapeRegExp(targetFolded)}(?:\\s|$)`);
      if (phraseRe.test(userFolded)) {
        return {
          isCorrect: true,
          matchQuality: 'flexible',
          matchedTarget: target,
          reason: 'Doğru ifade cümlen içinde yer alıyor',
        };
      }
      // Or all significant words of target appear in student text
      const targetWords = targetFolded
        .split(/\s+/)
        .filter((w) => w.length >= 3 && !STOP_AND_META_WORDS.has(w));
      if (
        targetWords.length >= 2 &&
        targetWords.every((tw) =>
          userTokens.some((ut) => ut === tw || (tw.length >= 4 && ut.startsWith(tw)))
        )
      ) {
        return {
          isCorrect: true,
          matchQuality: 'flexible',
          matchedTarget: target,
          reason: 'Anahtar kelimeler doğru eşleşti',
        };
      }
    } else {
      // Single-word target: match whole word or Turkish suffixed form (e.g. "mide" -> "midede", "alveol" -> "alveoller")
      const matched = userTokens.some((ut) => {
        if (ut === targetFolded) return true;
        if (targetFolded.length >= 4 && ut.startsWith(targetFolded)) {
          // Ensure suffix isn't completely unrelated long compound
          return ut.length - targetFolded.length <= 7;
        }
        return false;
      });
      if (matched) {
        return {
          isCorrect: true,
          matchQuality: 'flexible',
          matchedTarget: target,
          reason: 'Doğru kavram cevabında geçti',
        };
      }
    }
  }

  // Pass 4: Fuzzy Levenshtein typo tolerance on ASCII-folded text
  for (const target of acceptedAnswers) {
    const targetFolded = normalizeFolded(target);
    if (isNumericTarget(targetFolded)) continue;
    if (hasExtraNegation(userFolded, targetFolded, locale)) continue;

    const allowedWhole = maxFuzzyDistance(targetFolded.length);
    if (allowedWhole > 0 && levenshtein(userFolded, targetFolded) <= allowedWhole) {
      return {
        isCorrect: true,
        matchQuality: 'fuzzy',
        matchedTarget: target,
        reason: 'Küçük yazım farkı tolere edildi',
      };
    }

    // For single-word targets (len >= 5), check each individual word in student answer
    if (!targetFolded.includes(' ') && targetFolded.length >= 5) {
      const allowedWord = maxFuzzyDistance(targetFolded.length);
      for (const word of userTokens) {
        if (Math.abs(word.length - targetFolded.length) > allowedWord) continue;
        if (levenshtein(word, targetFolded) <= allowedWord) {
          return {
            isCorrect: true,
            matchQuality: 'fuzzy',
            matchedTarget: target,
            reason: 'Küçük yazım farkı tolere edildi',
          };
        }
      }
    }
  }

  return { isCorrect: false, matchQuality: 'none' };
}

function extractMeaningfulKeywords(text: string): string[] {
  const tokens = tokenizeFolded(text);
  const unique = new Set<string>();
  for (const token of tokens) {
    if (token.length < 3) continue;
    if (/^-?\d+(?:\.\d+)?$/.test(token)) continue;
    if (STOP_AND_META_WORDS.has(token)) continue;
    unique.add(token);
  }
  return Array.from(unique);
}

function keywordMatchesStudent(keyword: string, studentTokens: string[]): boolean {
  for (const st of studentTokens) {
    if (st === keyword) return true;
    // Turkish agglutinative stem prefix match (>= 4 chars)
    const minLen = Math.min(st.length, keyword.length);
    if (minLen >= 4) {
      const prefixLen = Math.min(minLen, 5);
      if (
        st.slice(0, prefixLen) === keyword.slice(0, prefixLen) &&
        Math.abs(st.length - keyword.length) <= 6
      ) {
        return true;
      }
      if (
        minLen >= 4 &&
        (st.startsWith(keyword.slice(0, 4)) || keyword.startsWith(st.slice(0, 4))) &&
        st.slice(0, 4) === keyword.slice(0, 4) &&
        minLen >= 5
      ) {
        // Require at least 4-char exact prefix match for >=5 char words
        return true;
      }
    }
    if (keyword.length >= 6 && Math.abs(st.length - keyword.length) <= 1) {
      if (levenshtein(st, keyword) <= 1) return true;
    }
  }
  return false;
}

export function preGradeOpenEndedLocal(
  studentText: string,
  modelAnswer: string,
  rubricItems: { label: string; points: number }[] | undefined,
  maxPoints: number,
  locale: 'tr-TR' | 'en-US' = 'tr-TR'
): OpenEndedLocalEvalResult {
  const trimmed = studentText.trim();
  const rubricCount = rubricItems?.length ?? 0;

  if (trimmed.replace(/\s+/g, '').length < 2) {
    return {
      suggestedScore: 0,
      rubricChecks: new Array<boolean>(rubricCount).fill(false),
      feedback: 'Bu soruyu boş bıraktın.',
      mode: 'local',
    };
  }

  const studentFolded = normalizeFolded(trimmed);
  const studentTokens = tokenizeFolded(trimmed);
  const studentNums = extractNumbers(studentFolded);
  const studentMeaningful = extractMeaningfulKeywords(trimmed);

  const modelFolded = normalizeFolded(modelAnswer);
  const modelKeywords = extractMeaningfulKeywords(modelAnswer);
  const modelNums = extractNumbers(modelFolded);

  // Direct short-answer check against modelAnswer
  const directHit = evaluateShortAnswerSmart(trimmed, [modelAnswer], locale).isCorrect;

  // Compute overall keyword + number overlap ratio against modelAnswer
  let modelHits = 0;
  for (const kw of modelKeywords) {
    if (keywordMatchesStudent(kw, studentTokens)) modelHits += 1;
  }
  let modelNumHits = 0;
  for (const mn of modelNums) {
    if (studentNums.some((sn) => numbersNearlyEqual(sn.value, mn.value))) {
      modelNumHits += 1;
    }
  }

  const totalModelSignals = modelKeywords.length + modelNums.length;
  const overallRatio = directHit
    ? 1
    : totalModelSignals > 0
    ? Math.min(1, (modelHits + modelNumHits * 1.5) / Math.max(1, totalModelSignals))
    : studentMeaningful.length >= 3
    ? 0.5
    : 0;

  if (rubricItems && rubricItems.length > 0) {
    const rubricChecks = rubricItems.map((item, idx) => {
      if (directHit) return true;

      const itemFolded = normalizeFolded(item.label);
      const itemKeywords = extractMeaningfulKeywords(item.label);
      const itemNums = extractNumbers(itemFolded);

      // Check numeric matches explicitly cited in rubric item
      if (itemNums.length > 0) {
        const matchedNum = itemNums.some((inm) =>
          studentNums.some((sn) => numbersNearlyEqual(sn.value, inm.value))
        );
        if (matchedNum) return true;
      }

      // Check specific keywords from rubric item
      if (itemKeywords.length > 0) {
        const hits = itemKeywords.filter((kw) =>
          keywordMatchesStudent(kw, studentTokens)
        ).length;
        const threshold = itemKeywords.length <= 2 ? 1 : Math.ceil(itemKeywords.length * 0.35);
        if (hits >= threshold) return true;
      }

      // Fallback when rubric item label is generic (e.g. "Doğru sonuca ulaşma" / "Uygun açıklama yapma")
      if (itemKeywords.length <= 1 && itemNums.length === 0) {
        // Check if modelAnswer's final number appears in student's answer for last/result rubric
        if (
          modelNums.length > 0 &&
          idx === rubricItems.length - 1 &&
          studentNums.some((sn) =>
            numbersNearlyEqual(sn.value, modelNums[modelNums.length - 1].value)
          )
        ) {
          return true;
        }
        // Proportional threshold based on overall modelAnswer overlap
        const itemThreshold = (idx + 1) / (rubricItems.length + 1);
        return overallRatio >= Math.max(0.22, itemThreshold * 0.65);
      }

      // Secondary fallback: strong overall modelAnswer overlap
      return overallRatio >= 0.65 && studentMeaningful.length >= 3;
    });

    const rawSum = rubricItems.reduce(
      (sum, item, i) => sum + (rubricChecks[i] ? item.points : 0),
      0
    );
    const suggestedScore = Math.max(0, Math.min(maxPoints, Math.round(rawSum)));
    const ratio = maxPoints > 0 ? suggestedScore / maxPoints : 0;

    let lead = '';
    if (ratio >= 0.85) {
      lead = 'Harika görünüyor! Önemli kavramların çoğu cevabında var.';
    } else if (ratio >= 0.45) {
      lead = 'İyi gidiyorsun! Cevabında doğru noktalar yakalandı.';
    } else if (suggestedScore > 0) {
      lead = 'Başlangıç için güzel, örnek cevapla karşılaştırıp eksikleri görebilirsin.';
    } else {
      lead = 'Örnek cevapla birebir anahtar kelime eşleşmedi.';
    }

    return {
      suggestedScore,
      rubricChecks,
      feedback: `${lead} Ön puanlama yapıldı — kendi cümlen anlamca doğruysa aşağıdaki rubrik kutularını düzenleyebilirsin.`,
      mode: 'local',
    };
  }

  // No rubricItems: estimate proportional score cleanly
  let suggestedScore = 0;
  if (directHit) {
    suggestedScore = maxPoints;
  } else if (overallRatio >= 0.6) {
    suggestedScore = maxPoints;
  } else if (overallRatio >= 0.28) {
    suggestedScore = Math.round(maxPoints * Math.min(0.85, overallRatio + 0.2));
  } else if (overallRatio > 0) {
    suggestedScore = Math.round(maxPoints * 0.25);
  }
  suggestedScore = Math.max(0, Math.min(maxPoints, suggestedScore));

  return {
    suggestedScore,
    rubricChecks: [],
    feedback:
      'Ön puanlama yapıldı — kendi cümlen anlamca doğruysa aşağıdaki puan butonlarını düzenleyebilirsin.',
    mode: 'local',
  };
}
