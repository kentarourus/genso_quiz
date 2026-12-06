import { ELEMENTS, CATEGORY_META, STATE_META, CLUE_TYPE_META } from "../data/elements.js";

export { CLUE_TYPE_META };

export const QUESTION_LABELS = {
  number: "原子番号",
  symbol: "元素記号",
  name: "元素名",
  feature: "元素の特徴",
};

export const ANSWER_LABELS = {
  number: "原子番号",
  symbol: "元素記号",
  name: "元素名",
};

export const SCOPE_META = {
  basic20: { label: "基本 20", desc: "1〜20番（H〜Ca）" },
  standard36: { label: "標準 36", desc: "1〜36番（H〜Kr）" },
  major: { label: "主要元素", desc: "頻出・身近な元素" },
  all: { label: "全 118", desc: "1〜118番すべて" },
  weak: { label: "苦手復習", desc: "間違えた元素のみ" },
};

export function pickClue(element, clueType = "random", rng = Math.random) {
  if (!element.clues || element.clues.length === 0) {
    return { type: "property", text: "" };
  }
  if (clueType && clueType !== "random") {
    const matched = element.clues.find((c) => c.type === clueType);
    if (matched) return matched;
  }
  const index = Math.floor(rng() * element.clues.length);
  return element.clues[index];
}

export function valueFor(element, mode, activeClue = null) {
  if (mode === "feature") {
    return activeClue ? activeClue.text : element.clues[0].text;
  }
  return String(element[mode]);
}

export function normalizeElementName(value) {
  return String(value ?? "")
    .normalize("NFKC")
    .trim()
    .replace(/[\s・･.\-＿_]/g, "")
    .replace(/[ぁ-ゖ]/g, (char) => String.fromCharCode(char.charCodeAt(0) + 0x60))
    .replace(/ー/g, "")
    .toLowerCase();
}

export function normalizeAnswer(value, answerMode) {
  const raw = String(value ?? "").normalize("NFKC").trim();
  if (!raw) return "";
  if (answerMode === "symbol") {
    return raw.replace(/\s+/g, "").toLowerCase();
  }
  if (answerMode === "number") {
    const cleaned = raw.replace(/^#/, "").replace(/番$/, "").trim();
    if (!/^\d+$/.test(cleaned)) return "";
    const parsed = Number.parseInt(cleaned, 10);
    return Number.isFinite(parsed) && parsed > 0 ? String(parsed) : "";
  }
  return normalizeElementName(raw);
}

export function acceptedAnswers(element, answerMode) {
  if (answerMode !== "name") return [valueFor(element, answerMode)];
  return [element.name, element.kana, element.en, ...element.aliases].filter(Boolean);
}

export function isAnswerCorrect(userAnswer, element, answerMode) {
  const normalized = normalizeAnswer(userAnswer, answerMode);
  if (!normalized) return false;
  return acceptedAnswers(element, answerMode).some(
    (candidate) => normalizeAnswer(candidate, answerMode) === normalized,
  );
}

export function resolveModes(questionMode, answerMode, changedGroup = "questionMode") {
  let q = questionMode;
  let a = answerMode;
  if (q === a) {
    if (changedGroup === "questionMode") {
      a = a === "name" ? "symbol" : "name";
    } else {
      q = q === "name" ? "symbol" : "name";
    }
  }
  return { questionMode: q, answerMode: a };
}

export function getScopeElements(scope, weakNumbers = []) {
  if (scope === "basic20") return ELEMENTS.filter((el) => el.number <= 20);
  if (scope === "standard36") return ELEMENTS.filter((el) => el.number <= 36);
  if (scope === "major") return ELEMENTS.filter((el) => el.major);
  if (scope === "weak") {
    const weakSet = new Set(weakNumbers);
    return ELEMENTS.filter((el) => weakSet.has(el.number));
  }
  return [...ELEMENTS];
}

export function shuffle(items, rng = Math.random) {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function buildDeck(pool, requestedSize, rng = Math.random) {
  if (!pool.length) return [];
  const shuffled = shuffle(pool, rng);
  if (requestedSize === "all") return shuffled;
  const count = Math.min(Math.max(1, Number(requestedSize) || 10), shuffled.length);
  return shuffled.slice(0, count);
}

export function buildChoices(correctElement, pool, answerMode, count = 4, rng = Math.random) {
  const sourcePool = pool.length >= count ? pool : ELEMENTS;
  const others = sourcePool.filter((el) => el.number !== correctElement.number);

  const sameCategory = others.filter((el) => el.category === correctElement.category);
  const nearNumber = others.filter(
    (el) => el.category !== correctElement.category && Math.abs(el.number - correctElement.number) <= 12,
  );
  const rest = others.filter(
    (el) => el.category !== correctElement.category && Math.abs(el.number - correctElement.number) > 12,
  );

  const distractors = [];
  const pickFrom = (candidates, limit) => {
    for (const item of shuffle(candidates, rng)) {
      if (distractors.length >= limit) break;
      if (!distractors.some((d) => d.number === item.number)) {
        distractors.push(item);
      }
    }
  };

  const targetDistractors = count - 1;
  pickFrom(sameCategory, Math.min(2, targetDistractors));
  pickFrom(nearNumber, targetDistractors);
  pickFrom(sameCategory, targetDistractors);
  pickFrom(rest, targetDistractors);

  const options = shuffle([correctElement, ...distractors.slice(0, targetDistractors)], rng);
  return options.map((el) => ({
    number: el.number,
    label: valueFor(el, answerMode),
    sublabel: answerMode === "name" ? el.symbol : answerMode === "symbol" ? el.name : el.symbol,
    isCorrect: el.number === correctElement.number,
  }));
}

export function formatPeriodGroup(element) {
  if (element.category === "lanthanide") return `第${element.period}周期・ランタノイド`;
  if (element.category === "actinide") return `第${element.period}周期・アクチノイド`;
  return `第${element.period}周期・${element.group}族`;
}

export function getProgressiveHints(element, questionMode, answerMode, activeClue = null) {
  const categoryLabel = CATEGORY_META[element.category]?.label ?? element.category;
  const stateLabel = STATE_META[element.state] ?? element.state;
  const positionText = `${categoryLabel} / ${formatPeriodGroup(element)} / 常温: ${stateLabel}`;

  let answerShapeHint;
  if (answerMode === "number") {
    const decade = Math.floor(element.number / 10) * 10;
    const rangeText = decade === 0 ? "1〜9番" : `${decade}〜${decade + 9}番`;
    answerShapeHint = `原子番号は ${rangeText}（${String(element.number).length}桁）`;
  } else if (answerMode === "symbol") {
    answerShapeHint = `元素記号は「${element.symbol.slice(0, 1)}」から始まる${element.symbol.length}文字`;
  } else {
    answerShapeHint = `元素名は「${element.name.slice(0, 1)}」から始まる${element.name.length}文字（読み: ${element.kana.slice(0, 1)}…）`;
  }

  if (questionMode === "feature") {
    const hints = [`分類・位置: ${positionText}`];
    const shownText = activeClue?.text ?? element.clues[0]?.text;
    const otherClues = element.clues.filter((c) => c.text !== shownText);
    for (const clue of otherClues) {
      const label = CLUE_TYPE_META[clue.type]?.label ?? "別の特徴";
      hints.push(`${label}: ${clue.text}`);
    }
    hints.push(answerShapeHint);
    return hints;
  }

  return [
    `特徴: ${element.clues[0].text}`,
    `分類・位置: ${positionText}`,
    answerShapeHint,
  ];
}

export function formatDuration(ms) {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));
  const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
  const seconds = String(totalSeconds % 60).padStart(2, "0");
  return `${minutes}:${seconds}`;
}
