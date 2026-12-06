import {
  ELEMENTS,
  ELEMENT_BY_NUMBER,
  CATEGORY_META,
  STATE_META,
  CLUE_TYPE_META,
} from "../data/elements.js";
import {
  QUESTION_LABELS,
  ANSWER_LABELS,
  SCOPE_META,
  pickClue,
  valueFor,
  isAnswerCorrect,
  resolveModes,
  getScopeElements,
  buildDeck,
  buildChoices,
  formatPeriodGroup,
  getProgressiveHints,
  formatDuration,
} from "./quiz-engine.js";

const STORAGE_KEYS = {
  records: "elementQuizRecords",
  progress: "elementQuizProgress",
  prefs: "elementQuizPrefs",
  theme: "elementQuizTheme",
};

function loadJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ストレージ制限時は無視
  }
}

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

const savedPrefs = loadJson(STORAGE_KEYS.prefs, {});

const state = {
  view: "quiz",
  questionMode: savedPrefs.questionMode || "feature",
  clueType: savedPrefs.clueType || "random",
  answerMode: savedPrefs.answerMode || "name",
  inputType: savedPrefs.inputType || "choice",
  scope: savedPrefs.scope || "major",
  setSize: savedPrefs.setSize || 10,
  autoAdvance: savedPrefs.autoAdvance !== undefined ? Boolean(savedPrefs.autoAdvance) : true,

  deck: [],
  deckIndex: 0,
  current: null,
  currentClue: null,
  currentChoices: [],
  currentHints: [],
  hintStep: 0,
  answered: false,

  setActive: false,
  setStartedAt: null,
  timerId: null,
  autoAdvanceTimerId: null,
  correct: 0,
  total: 0,
  streak: 0,
  bestStreak: 0,
  missedInSet: [],
  customPool: null,

  history: [],
  records: loadJson(STORAGE_KEYS.records, []),
  progress: loadJson(STORAGE_KEYS.progress, {}),

  // 周期表・図鑑
  tableSearch: "",
  tableCategory: "all",
  selectedElementNumber: 1,
};

// DOM参照
const el = {
  quizView: document.querySelector("#quizView"),
  tableView: document.querySelector("#tableView"),
  viewTabs: document.querySelectorAll(".view-tab"),
  themeToggleButton: document.querySelector("#themeToggleButton"),
  themeIcon: document.querySelector("#themeIcon"),

  correctCount: document.querySelector("#correctCount"),
  totalCount: document.querySelector("#totalCount"),
  streakCount: document.querySelector("#streakCount"),
  timer: document.querySelector("#timer"),
  startSetButton: document.querySelector("#startSetButton"),

  settingsToggleButton: document.querySelector("#settingsToggleButton"),
  settingsSummary: document.querySelector("#settingsSummary"),
  settingsChevron: document.querySelector("#settingsChevron"),
  settingsDrawer: document.querySelector("#settingsDrawer"),
  closeSettingsButton: document.querySelector("#closeSettingsButton"),

  questionMode: document.querySelector("#questionMode"),
  clueTypeRow: document.querySelector("#clueTypeRow"),
  clueTypeSelect: document.querySelector("#clueTypeSelect"),
  answerMode: document.querySelector("#answerMode"),
  inputType: document.querySelector("#inputType"),
  scopeSelect: document.querySelector("#scopeSelect"),
  weakScopeOption: document.querySelector("#weakScopeOption"),
  setSize: document.querySelector("#setSize"),
  autoAdvanceToggle: document.querySelector("#autoAdvanceToggle"),

  questionCard: document.querySelector("#questionCard"),
  questionMeta: document.querySelector("#questionMeta"),
  progressText: document.querySelector("#progressText"),
  progressFill: document.querySelector("#progressFill"),
  hintButton: document.querySelector("#hintButton"),
  hintCounter: document.querySelector("#hintCounter"),
  skipButton: document.querySelector("#skipButton"),

  promptTile: document.querySelector("#promptTile"),
  promptTileCaption: document.querySelector("#promptTileCaption"),
  promptTileValue: document.querySelector("#promptTileValue"),
  promptFeature: document.querySelector("#promptFeature"),
  promptFeatureBadge: document.querySelector("#promptFeatureBadge"),
  promptFeatureText: document.querySelector("#promptFeatureText"),
  hintsBox: document.querySelector("#hintsBox"),

  choicesGrid: document.querySelector("#choicesGrid"),
  answerForm: document.querySelector("#answerForm"),
  answerLabel: document.querySelector("#answerLabel"),
  answerInput: document.querySelector("#answerInput"),
  submitAnswerButton: document.querySelector("#submitAnswerButton"),

  feedbackCard: document.querySelector("#feedbackCard"),
  feedbackStatus: document.querySelector("#feedbackStatus"),
  nextQuestionButton: document.querySelector("#nextQuestionButton"),
  miniProfile: document.querySelector("#miniProfile"),

  resultCard: document.querySelector("#resultCard"),
  resultTitle: document.querySelector("#resultTitle"),
  resultSubtitle: document.querySelector("#resultSubtitle"),
  resultScore: document.querySelector("#resultScore"),
  resultAccuracy: document.querySelector("#resultAccuracy"),
  resultTime: document.querySelector("#resultTime"),
  resultBestStreak: document.querySelector("#resultBestStreak"),
  retrySetButton: document.querySelector("#retrySetButton"),
  reviewMissedButton: document.querySelector("#reviewMissedButton"),
  resultMissedSection: document.querySelector("#resultMissedSection"),
  resultMissedList: document.querySelector("#resultMissedList"),

  resetSessionButton: document.querySelector("#resetSessionButton"),
  resetProgressButton: document.querySelector("#resetProgressButton"),
  masteredCount: document.querySelector("#masteredCount"),
  masteryFill: document.querySelector("#masteryFill"),
  weakCountSide: document.querySelector("#weakCountSide"),
  practiceWeakQuickButton: document.querySelector("#practiceWeakQuickButton"),
  recordsList: document.querySelector("#recordsList"),
  clearRecordsButton: document.querySelector("#clearRecordsButton"),
  historyList: document.querySelector("#historyList"),

  tableSearchInput: document.querySelector("#tableSearchInput"),
  tableMatchCount: document.querySelector("#tableMatchCount"),
  categoryFilters: document.querySelector("#categoryFilters"),
  elementDetailCard: document.querySelector("#elementDetailCard"),
  periodicGrid: document.querySelector("#periodicGrid"),
};

function savePrefs() {
  saveJson(STORAGE_KEYS.prefs, {
    questionMode: state.questionMode,
    clueType: state.clueType,
    answerMode: state.answerMode,
    inputType: state.inputType,
    scope: state.scope,
    setSize: state.setSize,
    autoAdvance: state.autoAdvance,
  });
}

function getWeakNumbers() {
  return Object.entries(state.progress)
    .filter(([, item]) => item && item.weak)
    .map(([num]) => Number(num))
    .sort((a, b) => a - b);
}

function getMasteredNumbers() {
  return Object.entries(state.progress)
    .filter(([, item]) => item && item.correct > 0)
    .map(([num]) => Number(num));
}

function recordElementResult(elementNumber, isCorrect) {
  const key = String(elementNumber);
  const current = state.progress[key] || { correct: 0, wrong: 0, weak: false };
  if (isCorrect) {
    current.correct += 1;
    current.weak = false;
  } else {
    current.wrong += 1;
    current.weak = true;
  }
  state.progress[key] = current;
  saveJson(STORAGE_KEYS.progress, state.progress);
  renderMasterySummary();
}

function toggleWeakElement(elementNumber) {
  const key = String(elementNumber);
  const current = state.progress[key] || { correct: 0, wrong: 0, weak: false };
  current.weak = !current.weak;
  state.progress[key] = current;
  saveJson(STORAGE_KEYS.progress, state.progress);
  renderMasterySummary();
  renderPeriodicTable();
  renderElementDetail(elementNumber);
}

function clearTimers() {
  if (state.timerId) {
    window.clearInterval(state.timerId);
    state.timerId = null;
  }
  if (state.autoAdvanceTimerId) {
    window.clearTimeout(state.autoAdvanceTimerId);
    state.autoAdvanceTimerId = null;
  }
}

function clearAutoAdvance() {
  if (state.autoAdvanceTimerId) {
    window.clearTimeout(state.autoAdvanceTimerId);
    state.autoAdvanceTimerId = null;
  }
}

function getActivePool() {
  if (state.customPool && state.customPool.length > 0) {
    return state.customPool;
  }
  const weakNumbers = getWeakNumbers();
  if (state.scope === "weak" && weakNumbers.length === 0) {
    state.scope = "major";
    syncControlStates();
  }
  return getScopeElements(state.scope, weakNumbers);
}

function setSettingsOpen(open) {
  el.settingsDrawer.hidden = !open;
  el.settingsToggleButton.setAttribute("aria-expanded", String(open));
  el.settingsChevron.textContent = open ? "▴" : "▾";
}

function syncControlStates() {
  const resolved = resolveModes(state.questionMode, state.answerMode);
  state.questionMode = resolved.questionMode;
  state.answerMode = resolved.answerMode;

  el.questionMode.querySelectorAll("button").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.mode === state.questionMode);
  });
  el.clueTypeRow.hidden = state.questionMode !== "feature";
  el.clueTypeSelect.querySelectorAll("button").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.clue === state.clueType);
  });
  el.answerMode.querySelectorAll("button").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.mode === state.answerMode);
  });
  el.inputType.querySelectorAll("button").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.type === state.inputType);
  });

  const weakCount = getWeakNumbers().length;
  el.weakScopeOption.textContent = `苦手復習 (${weakCount})`;
  el.weakScopeOption.disabled = weakCount === 0;
  if (state.scope === "weak" && weakCount === 0) {
    state.scope = "major";
  }

  el.scopeSelect.value = state.scope;
  el.setSize.value = String(state.setSize);
  el.autoAdvanceToggle.checked = state.autoAdvance;

  const qShort =
    state.questionMode === "feature"
      ? state.clueType === "random"
        ? "特徴"
        : `特徴(${CLUE_TYPE_META[state.clueType]?.short ?? "特徴"})`
      : QUESTION_LABELS[state.questionMode];
  const aShort = ANSWER_LABELS[state.answerMode];
  const typeShort = state.inputType === "choice" ? "4択" : "記述";
  const scopeShort = SCOPE_META[state.scope]?.label || "";
  const sizeShort = state.setSize === "all" ? "全問" : `${state.setSize}問`;
  el.settingsSummary.textContent = `${qShort} → ${aShort}・${typeShort}・${scopeShort}・${sizeShort}`;
}

function updateStatsUI() {
  el.correctCount.textContent = String(state.correct);
  el.totalCount.textContent = String(state.total);
  el.streakCount.textContent = String(state.streak);

  const deckLength = state.deck.length || 1;
  const completedCount = state.answered ? state.deckIndex + 1 : state.deckIndex;
  const pct = Math.min(100, Math.round((completedCount / deckLength) * 100));
  el.progressFill.style.width = `${pct}%`;

  const currentNumber = Math.min(state.deckIndex + 1, deckLength);
  const scopeLabel = state.customPool
    ? "復習セット"
    : SCOPE_META[state.scope]?.label || "";
  el.progressText.textContent = state.setActive
    ? `${currentNumber} / ${deckLength} 問目（${scopeLabel}）`
    : `${currentNumber} / ${deckLength} 問目（回答でスタート・${scopeLabel}）`;
}

function updateTimerUI() {
  if (!state.setActive || !state.setStartedAt) return;
  el.timer.textContent = formatDuration(Date.now() - state.setStartedAt);
}

function prepareDeck({ startImmediately = false, customPool = null } = {}) {
  clearTimers();
  state.customPool = customPool;
  const pool = getActivePool();
  const requestedSize = customPool ? "all" : state.setSize;
  state.deck = buildDeck(pool, requestedSize);
  state.deckIndex = 0;
  state.correct = 0;
  state.total = 0;
  state.streak = 0;
  state.bestStreak = 0;
  state.missedInSet = [];
  state.answered = false;
  state.setActive = startImmediately;
  state.setStartedAt = startImmediately ? Date.now() : null;

  el.timer.textContent = "00:00";
  el.startSetButton.textContent = startImmediately ? "やり直し" : "開始";
  el.resultCard.hidden = true;
  el.questionCard.hidden = false;

  if (startImmediately) {
    setSettingsOpen(false);
    state.timerId = window.setInterval(updateTimerUI, 250);
  }

  renderCurrentQuestion();
}

function ensureSetStarted() {
  if (state.setActive) return;
  setSettingsOpen(false);
  state.setActive = true;
  state.setStartedAt = Date.now();
  el.timer.textContent = "00:00";
  el.startSetButton.textContent = "やり直し";
  state.timerId = window.setInterval(updateTimerUI, 250);
}

function renderCurrentQuestion() {
  clearAutoAdvance();
  const current = state.deck[state.deckIndex];
  if (!current) {
    finishSet();
    return;
  }

  state.current = current;
  state.currentClue = pickClue(current, state.clueType);
  state.answered = false;
  state.hintStep = 0;
  state.currentHints = getProgressiveHints(current, state.questionMode, state.answerMode, state.currentClue);

  el.questionMeta.textContent = `${QUESTION_LABELS[state.questionMode]}から${ANSWER_LABELS[state.answerMode]}を答える`;

  // 問題表示（特徴モード vs 通常モード）
  if (state.questionMode === "feature") {
    el.promptTile.hidden = true;
    el.promptFeature.hidden = false;
    const clueLabel = CLUE_TYPE_META[state.currentClue.type]?.label ?? "元素の特徴";
    el.promptFeatureBadge.textContent = `特徴・${clueLabel}`;
    el.promptFeatureText.textContent = state.currentClue.text;
  } else {
    el.promptFeature.hidden = true;
    el.promptTile.hidden = false;
    el.promptTileCaption.textContent = QUESTION_LABELS[state.questionMode];
    el.promptTileValue.textContent = valueFor(current, state.questionMode);
  }

  // ヒント初期化
  renderHints();
  el.skipButton.disabled = false;

  // フィードバック初期化
  el.feedbackCard.hidden = true;
  el.feedbackCard.className = "feedback-card";
  el.miniProfile.innerHTML = "";

  // 回答UI切替
  if (state.inputType === "choice") {
    el.answerForm.hidden = true;
    el.choicesGrid.hidden = false;
    const pool = getActivePool();
    state.currentChoices = buildChoices(current, pool, state.answerMode, 4);
    renderChoices();
  } else {
    el.choicesGrid.hidden = true;
    el.answerForm.hidden = false;
    el.answerLabel.textContent = `${ANSWER_LABELS[state.answerMode]}を入力`;
    el.answerInput.value = "";
    el.answerInput.disabled = false;
    el.submitAnswerButton.disabled = false;
    el.answerInput.inputMode = state.answerMode === "number" ? "numeric" : "text";
    el.answerInput.placeholder =
      state.answerMode === "number"
        ? "例: 1, 6, 79"
        : state.answerMode === "symbol"
          ? "例: H, Fe, Au（大文字小文字は自由）"
          : "例: 水素、すいそ、プラチナ";
    window.setTimeout(() => el.answerInput.focus(), 0);
  }

  updateStatsUI();
}

function renderHints() {
  const totalHints = state.currentHints.length;
  el.hintCounter.textContent = `(${state.hintStep}/${totalHints})`;
  el.hintButton.disabled = state.answered || state.hintStep >= totalHints;

  if (state.hintStep === 0) {
    el.hintsBox.hidden = true;
    el.hintsBox.innerHTML = "";
    return;
  }

  el.hintsBox.hidden = false;
  el.hintsBox.innerHTML = state.currentHints
    .slice(0, state.hintStep)
    .map((hint, idx) => `<li><strong>ヒント${idx + 1}</strong>${escapeHtml(hint)}</li>`)
    .join("");
}

function revealNextHint() {
  if (state.answered || state.hintStep >= state.currentHints.length) return;
  state.hintStep += 1;
  renderHints();
}

function renderChoices() {
  el.choicesGrid.innerHTML = state.currentChoices
    .map(
      (choice, index) => `
      <button type="button" class="choice-btn" data-index="${index}">
        <span class="choice-key">${index + 1}</span>
        <span class="choice-label">${escapeHtml(choice.label)}</span>
      </button>
    `,
    )
    .join("");
}

function renderMiniProfile(element) {
  const catMeta = CATEGORY_META[element.category];
  const stateLabel = STATE_META[element.state];
  const altClue =
    state.questionMode === "feature"
      ? element.clues.find((c) => c.text !== state.currentClue?.text) || element.clues[0]
      : element.clues[0];
  const clueTag = CLUE_TYPE_META[altClue.type]?.short ?? "特徴";

  el.miniProfile.innerHTML = `
    <div class="mini-tile cat-${escapeHtml(element.category)}">
      <span class="mini-tile-num">${element.number}</span>
      <span class="mini-tile-sym">${escapeHtml(element.symbol)}</span>
      <span class="mini-tile-name">${escapeHtml(element.name)}</span>
    </div>
    <div>
      <div class="mini-info-head">
        <span class="mini-info-name">${element.number}. ${escapeHtml(element.name)}（${escapeHtml(element.symbol)}）</span>
        <span class="mini-info-en">${escapeHtml(element.en)}</span>
      </div>
      <div class="mini-tags">
        <span class="tag-pill">${escapeHtml(catMeta.label)}</span>
        <span class="tag-pill">${escapeHtml(formatPeriodGroup(element))}</span>
        <span class="tag-pill">常温: ${escapeHtml(stateLabel)}</span>
      </div>
      <p class="mini-clue"><span class="clue-type-tag">${escapeHtml(clueTag)}</span> ${escapeHtml(altClue.text)}</p>
    </div>
  `;
}

function handleAnswerResolution({ isCorrect, skipped = false, chosenIndex = null }) {
  if (state.answered || !state.current) return;
  ensureSetStarted();
  state.answered = true;

  const current = state.current;
  state.total += 1;
  if (isCorrect) {
    state.correct += 1;
    state.streak += 1;
    if (state.streak > state.bestStreak) state.bestStreak = state.streak;
  } else {
    state.streak = 0;
    if (!state.missedInSet.some((item) => item.number === current.number)) {
      state.missedInSet.push(current);
    }
  }

  recordElementResult(current.number, isCorrect);
  addHistory(current, isCorrect, skipped);

  // 回答UIのロックとハイライト
  el.hintButton.disabled = true;
  el.skipButton.disabled = true;

  if (state.inputType === "choice") {
    el.choicesGrid.querySelectorAll(".choice-btn").forEach((btn, idx) => {
      const choice = state.currentChoices[idx];
      btn.disabled = true;
      if (choice.isCorrect) {
        btn.classList.add("is-correct");
      } else if (chosenIndex === idx) {
        btn.classList.add("is-wrong");
      } else {
        btn.classList.add("is-dim");
      }
    });
  } else {
    el.answerInput.disabled = true;
    el.submitAnswerButton.disabled = true;
  }

  // フィードバック表示
  const expected = valueFor(current, state.answerMode);
  el.feedbackCard.hidden = false;
  el.feedbackCard.className = `feedback-card ${isCorrect ? "is-ok" : "is-bad"}`;
  if (isCorrect) {
    el.feedbackStatus.textContent = `正解！ ${current.name}（${current.symbol} / ${current.number}）`;
  } else if (skipped) {
    el.feedbackStatus.textContent = `スキップ — 答えは「${expected}」です`;
  } else {
    el.feedbackStatus.textContent = `不正解 — 答えは「${expected}」です`;
  }

  const isLast = state.deckIndex + 1 >= state.deck.length;
  el.nextQuestionButton.textContent = isLast ? "結果を見る (Enter)" : "次の問題へ (Enter)";
  renderMiniProfile(current);
  updateStatsUI();

  if (isCorrect && state.autoAdvance) {
    state.autoAdvanceTimerId = window.setTimeout(() => {
      advanceQuestion();
    }, 950);
  }
}

function advanceQuestion() {
  clearAutoAdvance();
  if (state.deckIndex + 1 >= state.deck.length) {
    finishSet();
    return;
  }
  state.deckIndex += 1;
  renderCurrentQuestion();
}

function finishSet() {
  clearTimers();
  state.setActive = false;
  const elapsed = state.setStartedAt ? Date.now() - state.setStartedAt : 0;
  const totalSize = state.deck.length || state.total || 1;
  const accuracy = Math.round((state.correct / totalSize) * 100);

  const scopeLabel = state.customPool ? "復習" : SCOPE_META[state.scope]?.label || "";
  const inputLabel = state.inputType === "choice" ? "4択" : "記述";
  const modeLabel = `${QUESTION_LABELS[state.questionMode]}→${ANSWER_LABELS[state.answerMode]}`;

  const record = {
    size: totalSize,
    correct: state.correct,
    time: elapsed,
    date: new Date().toLocaleString("ja-JP", {
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    }),
    mode: `${modeLabel}（${inputLabel}・${scopeLabel}）`,
  };
  state.records.unshift(record);
  state.records = state.records.slice(0, 12);
  saveJson(STORAGE_KEYS.records, state.records);
  renderRecords();

  // リザルトカード表示
  el.questionCard.hidden = true;
  el.resultCard.hidden = false;
  el.startSetButton.textContent = "開始";

  el.resultTitle.textContent =
    accuracy === 100
      ? "パーフェクト達成！"
      : accuracy >= 80
        ? "すばらしい成績です！"
        : "セット完了！おつかれさま";
  el.resultSubtitle.textContent = `${modeLabel} / ${inputLabel} / ${scopeLabel}`;
  el.resultScore.textContent = `${state.correct} / ${totalSize}`;
  el.resultAccuracy.textContent = `${accuracy}%`;
  el.resultTime.textContent = formatDuration(elapsed);
  el.resultBestStreak.textContent = `${state.bestStreak}`;

  if (state.missedInSet.length > 0) {
    el.reviewMissedButton.hidden = false;
    el.resultMissedSection.hidden = false;
    el.resultMissedList.innerHTML = state.missedInSet
      .map(
        (item) => `
        <li class="missed-item">
          <div class="missed-item-head">
            <span class="tag-pill cat-${escapeHtml(item.category)}">${item.number} ${escapeHtml(item.symbol)}</span>
            <strong>${escapeHtml(item.name)}</strong>
            <span class="mini-info-en">${escapeHtml(item.en)}</span>
          </div>
          <p>${escapeHtml(item.clues[0].text)}</p>
        </li>
      `,
      )
      .join("");
  } else {
    el.reviewMissedButton.hidden = true;
    el.resultMissedSection.hidden = true;
    el.resultMissedList.innerHTML = "";
  }

  syncControlStates();
}

function addHistory(element, wasCorrect, skipped) {
  const qText =
    state.questionMode === "feature"
      ? `${(state.currentClue?.text ?? element.clues[0].text).slice(0, 26)}…`
      : valueFor(element, state.questionMode);
  const aText = `${element.number} ${element.symbol} ${element.name}`;

  state.history.unshift({
    wasCorrect,
    skipped,
    qText,
    aText,
  });
  state.history = state.history.slice(0, 8);
  renderHistory();
}

function renderHistory() {
  if (state.history.length === 0) {
    el.historyList.innerHTML = `<li class="empty-note">回答するとここに履歴が残ります。</li>`;
    return;
  }
  el.historyList.innerHTML = state.history
    .map(
      (item) => `
      <li class="history-item">
        <div>
          <span class="history-badge ${item.wasCorrect ? "ok" : "bad"}">${
            item.wasCorrect ? "正解" : item.skipped ? "スキップ" : "誤答"
          }</span>
          <strong>${escapeHtml(item.aText)}</strong>
        </div>
        <div class="record-meta">${escapeHtml(item.qText)}</div>
      </li>
    `,
    )
    .join("");
}

function renderRecords() {
  if (state.records.length === 0) {
    el.recordsList.innerHTML = `<li class="empty-note">セットを終えるとスコアと時間が残ります。</li>`;
    return;
  }
  el.recordsList.innerHTML = state.records
    .map(
      (record) => `
      <li class="record-item">
        <div class="record-top">
          <span class="record-score">${record.correct}/${record.size} 正解</span>
          <span class="record-time tabular">${formatDuration(record.time)}</span>
        </div>
        <div class="record-meta">${escapeHtml(record.mode)}・${escapeHtml(record.date)}</div>
      </li>
    `,
    )
    .join("");
}

function renderMasterySummary() {
  const mastered = getMasteredNumbers().length;
  const weak = getWeakNumbers().length;
  el.masteredCount.textContent = String(mastered);
  el.masteryFill.style.width = `${Math.round((mastered / ELEMENTS.length) * 100)}%`;
  el.weakCountSide.textContent = String(weak);
  el.practiceWeakQuickButton.hidden = weak === 0;
  syncControlStates();
}

// ===== 周期表・図鑑ビュー =====

function renderCategoryFilters() {
  const chips = [
    { key: "all", label: "すべて" },
    ...Object.entries(CATEGORY_META).map(([key, meta]) => ({ key, label: meta.label })),
  ];
  el.categoryFilters.innerHTML = chips
    .map(
      (chip) => `
      <button
        type="button"
        class="cat-chip ${state.tableCategory === chip.key ? "is-active" : ""}"
        data-category="${chip.key}"
      >${escapeHtml(chip.label)}</button>
    `,
    )
    .join("");
}

function elementMatchesFilter(element) {
  if (state.tableCategory !== "all" && element.category !== state.tableCategory) {
    return false;
  }
  const q = state.tableSearch.trim().toLowerCase();
  if (!q) return true;
  const haystack = [
    String(element.number),
    element.symbol,
    element.name,
    element.kana,
    element.en,
    ...element.aliases,
    ...element.clues.map((c) => c.text),
    CATEGORY_META[element.category]?.label || "",
    STATE_META[element.state] || "",
  ]
    .join(" ")
    .toLowerCase();
  return haystack.includes(q);
}

function renderPeriodicTable() {
  let matchCount = 0;
  const cellsHtml = [];

  // ランタノイド・アクチノイドの区切り行とラベル
  cellsHtml.push(`<div class="pt-spacer" style="grid-row: 8;"></div>`);
  cellsHtml.push(`<div class="pt-series-label" style="grid-row: 9; grid-column: 1 / 4;">ランタノイド (57–71)</div>`);
  cellsHtml.push(`<div class="pt-series-label" style="grid-row: 10; grid-column: 1 / 4;">アクチノイド (89–103)</div>`);

  for (const element of ELEMENTS) {
    const matches = elementMatchesFilter(element);
    if (matches) matchCount += 1;

    const prog = state.progress[String(element.number)];
    let dotHtml = "";
    if (prog?.weak) {
      dotHtml = `<span class="pt-status-dot weak" title="苦手リスト登録中"></span>`;
    } else if (prog?.correct > 0) {
      dotHtml = `<span class="pt-status-dot mastered" title="正解済み"></span>`;
    }

    const selectedClass = element.number === state.selectedElementNumber ? "is-selected" : "";
    const dimmedClass = matches ? "" : "is-dimmed";

    cellsHtml.push(`
      <button
        type="button"
        class="pt-cell cat-${escapeHtml(element.category)} ${selectedClass} ${dimmedClass}"
        style="grid-row: ${element.tableRow}; grid-column: ${element.tableCol};"
        data-number="${element.number}"
        title="${element.number} ${escapeHtml(element.name)} (${escapeHtml(element.symbol)})"
      >
        <span class="pt-num">${element.number}</span>
        ${dotHtml}
        <span class="pt-sym">${escapeHtml(element.symbol)}</span>
        <span class="pt-name">${escapeHtml(element.name)}</span>
      </button>
    `);
  }

  el.periodicGrid.innerHTML = cellsHtml.join("");
  el.tableMatchCount.textContent = `${matchCount} / ${ELEMENTS.length} 元素`;
}

function renderElementDetail(elementNumber) {
  const element = ELEMENT_BY_NUMBER.get(elementNumber) || ELEMENTS[0];
  state.selectedElementNumber = element.number;
  const catMeta = CATEGORY_META[element.category];
  const stateLabel = STATE_META[element.state];
  const prog = state.progress[String(element.number)] || { correct: 0, wrong: 0, weak: false };

  el.elementDetailCard.innerHTML = `
    <div class="detail-layout">
      <div class="detail-tile cat-${escapeHtml(element.category)}">
        <span class="detail-tile-num">${element.number}</span>
        <span class="detail-tile-sym">${escapeHtml(element.symbol)}</span>
        <span class="detail-tile-weight">${escapeHtml(element.weight)}</span>
      </div>
      <div>
        <div class="detail-head">
          <div>
            <span class="detail-title">${escapeHtml(element.name)}</span>
            <span class="detail-sub">${escapeHtml(element.kana)} / ${escapeHtml(element.en)}</span>
          </div>
          <button type="button" class="ghost-btn small" id="detailWeakToggle" data-number="${element.number}">
            ${prog.weak ? "★ 苦手から外す" : "☆ 苦手に追加"}
          </button>
        </div>
        <div class="mini-tags">
          <span class="tag-pill">${escapeHtml(catMeta.label)}</span>
          <span class="tag-pill">${escapeHtml(formatPeriodGroup(element))}</span>
          <span class="tag-pill">常温: ${escapeHtml(stateLabel)}</span>
          <span class="tag-pill">原子量: ${escapeHtml(element.weight)}</span>
          <span class="tag-pill">成績: 正解 ${prog.correct} / 不正解 ${prog.wrong}</span>
        </div>
        <ul class="detail-clues">
          ${element.clues
            .map(
              (clue) =>
                `<li><span class="clue-type-tag">${escapeHtml(CLUE_TYPE_META[clue.type]?.short ?? "特徴")}</span><span>${escapeHtml(clue.text)}</span></li>`,
            )
            .join("")}
        </ul>
      </div>
    </div>
  `;
}

// ===== テーマ＆ビュー切替 =====

function applyTheme(theme) {
  const next = theme === "dark" ? "dark" : "light";
  document.documentElement.dataset.theme = next;
  el.themeIcon.textContent = next === "dark" ? "☀️" : "🌙";
  try {
    localStorage.setItem(STORAGE_KEYS.theme, next);
  } catch {
    // 無視
  }
}

function initTheme() {
  let saved = null;
  try {
    saved = localStorage.getItem(STORAGE_KEYS.theme);
  } catch {
    saved = null;
  }
  if (saved === "dark" || saved === "light") {
    applyTheme(saved);
  } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
    applyTheme("dark");
  } else {
    applyTheme("light");
  }
}

function switchView(viewName) {
  state.view = viewName;
  el.quizView.hidden = viewName !== "quiz";
  el.tableView.hidden = viewName !== "table";
  el.viewTabs.forEach((tab) => {
    tab.classList.toggle("is-active", tab.dataset.view === viewName);
  });
  if (viewName === "table") {
    renderPeriodicTable();
    renderElementDetail(state.selectedElementNumber);
  }
}

// ===== イベント登録 =====

el.viewTabs.forEach((tab) => {
  tab.addEventListener("click", () => switchView(tab.dataset.view));
});

el.themeToggleButton.addEventListener("click", () => {
  const current = document.documentElement.dataset.theme;
  applyTheme(current === "dark" ? "light" : "dark");
});

el.settingsToggleButton.addEventListener("click", () => {
  setSettingsOpen(el.settingsDrawer.hidden);
});

el.closeSettingsButton.addEventListener("click", () => {
  setSettingsOpen(false);
});

el.questionMode.addEventListener("click", (event) => {
  const btn = event.target.closest("button");
  if (!btn) return;
  const resolved = resolveModes(btn.dataset.mode, state.answerMode, "questionMode");
  state.questionMode = resolved.questionMode;
  state.answerMode = resolved.answerMode;
  savePrefs();
  syncControlStates();
  prepareDeck({ startImmediately: false });
});

el.clueTypeSelect.addEventListener("click", (event) => {
  const btn = event.target.closest("button");
  if (!btn) return;
  state.clueType = btn.dataset.clue;
  savePrefs();
  syncControlStates();
  prepareDeck({ startImmediately: false });
});

el.answerMode.addEventListener("click", (event) => {
  const btn = event.target.closest("button");
  if (!btn) return;
  const resolved = resolveModes(state.questionMode, btn.dataset.mode, "answerMode");
  state.questionMode = resolved.questionMode;
  state.answerMode = resolved.answerMode;
  savePrefs();
  syncControlStates();
  prepareDeck({ startImmediately: false });
});

el.inputType.addEventListener("click", (event) => {
  const btn = event.target.closest("button");
  if (!btn) return;
  state.inputType = btn.dataset.type;
  savePrefs();
  syncControlStates();
  prepareDeck({ startImmediately: false });
});

el.scopeSelect.addEventListener("change", () => {
  state.scope = el.scopeSelect.value;
  savePrefs();
  syncControlStates();
  prepareDeck({ startImmediately: false });
});

el.setSize.addEventListener("change", () => {
  state.setSize = el.setSize.value === "all" ? "all" : Number(el.setSize.value);
  savePrefs();
  syncControlStates();
  prepareDeck({ startImmediately: false });
});

el.autoAdvanceToggle.addEventListener("change", () => {
  state.autoAdvance = el.autoAdvanceToggle.checked;
  savePrefs();
});

el.startSetButton.addEventListener("click", () => {
  prepareDeck({ startImmediately: true });
});

el.choicesGrid.addEventListener("click", (event) => {
  const btn = event.target.closest(".choice-btn");
  if (!btn || state.answered) return;
  const idx = Number(btn.dataset.index);
  const choice = state.currentChoices[idx];
  if (!choice) return;
  handleAnswerResolution({ isCorrect: choice.isCorrect, chosenIndex: idx });
});

el.answerForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (state.answered) {
    advanceQuestion();
    return;
  }
  const value = el.answerInput.value.trim();
  if (!value) {
    el.answerInput.focus();
    return;
  }
  const isCorrect = isAnswerCorrect(value, state.current, state.answerMode);
  handleAnswerResolution({ isCorrect });
});

el.hintButton.addEventListener("click", revealNextHint);

el.skipButton.addEventListener("click", () => {
  handleAnswerResolution({ isCorrect: false, skipped: true });
});

el.nextQuestionButton.addEventListener("click", advanceQuestion);

el.retrySetButton.addEventListener("click", () => {
  prepareDeck({ startImmediately: true });
});

el.reviewMissedButton.addEventListener("click", () => {
  if (state.missedInSet.length === 0) return;
  const reviewPool = [...state.missedInSet];
  prepareDeck({ startImmediately: true, customPool: reviewPool });
});

el.practiceWeakQuickButton.addEventListener("click", () => {
  if (getWeakNumbers().length === 0) return;
  state.scope = "weak";
  savePrefs();
  syncControlStates();
  prepareDeck({ startImmediately: true });
});

el.resetSessionButton.addEventListener("click", () => {
  state.history = [];
  renderHistory();
  prepareDeck({ startImmediately: false });
});

el.clearRecordsButton.addEventListener("click", () => {
  state.records = [];
  try {
    localStorage.removeItem(STORAGE_KEYS.records);
  } catch {
    // 無視
  }
  renderRecords();
});

el.resetProgressButton.addEventListener("click", () => {
  if (!window.confirm("習得状況と苦手リストをすべて初期化しますか？")) return;
  state.progress = {};
  try {
    localStorage.removeItem(STORAGE_KEYS.progress);
  } catch {
    // 無視
  }
  renderMasterySummary();
  if (state.scope === "weak") {
    state.scope = "major";
    savePrefs();
    syncControlStates();
    prepareDeck({ startImmediately: false });
  }
  if (state.view === "table") {
    renderPeriodicTable();
    renderElementDetail(state.selectedElementNumber);
  }
});

// 周期表・図鑑イベント
el.tableSearchInput.addEventListener("input", () => {
  state.tableSearch = el.tableSearchInput.value;
  renderPeriodicTable();
});

el.categoryFilters.addEventListener("click", (event) => {
  const chip = event.target.closest(".cat-chip");
  if (!chip) return;
  state.tableCategory = chip.dataset.category;
  renderCategoryFilters();
  renderPeriodicTable();
});

el.periodicGrid.addEventListener("click", (event) => {
  const cell = event.target.closest(".pt-cell");
  if (!cell) return;
  const num = Number(cell.dataset.number);
  renderElementDetail(num);
  renderPeriodicTable();
});

el.elementDetailCard.addEventListener("click", (event) => {
  const btn = event.target.closest("#detailWeakToggle");
  if (!btn) return;
  toggleWeakElement(Number(btn.dataset.number));
});

// キーボードショートカット
document.addEventListener("keydown", (event) => {
  if (state.view !== "quiz") return;
  if (event.isComposing || event.metaKey || event.ctrlKey || event.altKey) return;

  if (event.key === "Escape" && !el.settingsDrawer.hidden) {
    setSettingsOpen(false);
    return;
  }

  const activeTag = document.activeElement?.tagName;
  const isFormControlFocus = activeTag === "INPUT" || activeTag === "SELECT" || activeTag === "TEXTAREA";

  if (event.key === "Enter" && state.answered && !el.questionCard.hidden) {
    event.preventDefault();
    advanceQuestion();
    return;
  }

  if (isFormControlFocus) return;

  if ((event.key === "h" || event.key === "H") && !state.answered && !el.questionCard.hidden) {
    event.preventDefault();
    revealNextHint();
    return;
  }

  if (
    state.inputType === "choice" &&
    !state.answered &&
    !el.questionCard.hidden &&
    ["1", "2", "3", "4"].includes(event.key)
  ) {
    const idx = Number(event.key) - 1;
    const choice = state.currentChoices[idx];
    if (choice) {
      event.preventDefault();
      handleAnswerResolution({ isCorrect: choice.isCorrect, chosenIndex: idx });
    }
  }
});

// 初期化
initTheme();
renderCategoryFilters();
renderMasterySummary();
renderRecords();
renderHistory();
syncControlStates();
prepareDeck({ startImmediately: false });
