import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { ELEMENTS, ELEMENT_BY_NUMBER, CATEGORY_META, STATE_META, CLUE_TYPE_META } from "../data/elements.js";
import {
  pickClue,
  normalizeAnswer,
  isAnswerCorrect,
  resolveModes,
  getScopeElements,
  buildDeck,
  buildChoices,
  getProgressiveHints,
  formatDuration,
} from "../js/quiz-engine.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");

test("118元素すべての基本データ・3パターンの特徴・周期表座標が完全かつ重複なし", () => {
  assert.equal(ELEMENTS.length, 118);

  const symbols = new Set();
  const names = new Set();
  const coords = new Set();

  ELEMENTS.forEach((el, index) => {
    assert.equal(el.number, index + 1, `原子番号の連番チェック: index=${index}`);
    assert.ok(el.symbol && !symbols.has(el.symbol), `記号重複: ${el.symbol}`);
    assert.ok(el.name && !names.has(el.name), `元素名重複: ${el.name}`);
    assert.ok(el.kana && el.kana.length > 0, `読み欠損: ${el.name}`);
    assert.ok(el.en && el.en.length > 0, `英語名欠損: ${el.name}`);
    assert.ok(CATEGORY_META[el.category], `不正カテゴリ: ${el.category}`);
    assert.ok(STATE_META[el.state], `不正状態: ${el.state}`);

    assert.ok(Array.isArray(el.clues) && el.clues.length === 3, `特徴文は3パターン必須: ${el.name}`);
    const clueTypes = new Set(el.clues.map((c) => c.type));
    assert.deepEqual(
      clueTypes,
      new Set(["property", "usage", "origin"]),
      `特徴タイプ(property/usage/origin)欠損: ${el.name}`,
    );
    for (const clue of el.clues) {
      assert.ok(CLUE_TYPE_META[clue.type], `未定義の特徴タイプ: ${clue.type}`);
      assert.ok(typeof clue.text === "string" && clue.text.length >= 15, `特徴文が短すぎます: ${el.name} (${clue.type})`);
    }

    const coordKey = `${el.tableRow}:${el.tableCol}`;
    assert.ok(!coords.has(coordKey), `周期表座標重複: ${el.name} (${coordKey})`);
    coords.add(coordKey);
    symbols.add(el.symbol);
    names.add(el.name);
  });
});

test("全354特徴文に答えとなる元素名・元素記号がネタバレしていないこと", () => {
  const leaks = [];
  for (const el of ELEMENTS) {
    for (const clue of el.clues) {
      const text = clue.text;
      if (text.includes(el.name)) {
        leaks.push(`#${el.number} ${el.name} [${clue.type}] に元素名「${el.name}」が含まれています: ${text}`);
      }
      if (el.kana.length >= 3 && text.includes(el.kana)) {
        leaks.push(`#${el.number} ${el.name} [${clue.type}] に読み「${el.kana}」が含まれています: ${text}`);
      }
      const symRegex = new RegExp(`(?<![A-Za-z])${el.symbol}(?![A-Za-z])`);
      if (symRegex.test(text)) {
        leaks.push(`#${el.number} ${el.name} [${clue.type}] に記号「${el.symbol}」が含まれています: ${text}`);
      }
    }
  }
  assert.deepEqual(leaks, [], `ネタバレ検出:\n${leaks.join("\n")}`);
});

test("特徴パターン選択 (pickClue) と連動ヒント生成", () => {
  const carbon = ELEMENT_BY_NUMBER.get(6);
  const propClue = pickClue(carbon, "property");
  const usageClue = pickClue(carbon, "usage");
  const originClue = pickClue(carbon, "origin");

  assert.equal(propClue.type, "property");
  assert.equal(usageClue.type, "usage");
  assert.equal(originClue.type, "origin");

  // ランダム選択は指定RNGに応じて各パターンを返す
  assert.equal(pickClue(carbon, "random", () => 0.0).type, "property");
  assert.equal(pickClue(carbon, "random", () => 0.4).type, "usage");
  assert.equal(pickClue(carbon, "random", () => 0.9).type, "origin");

  // 出題文に使ったパターン以外の2パターンがヒントに含まれること
  const hints = getProgressiveHints(carbon, "feature", "name", originClue);
  assert.equal(hints.length, 4);
  assert.match(hints[0], /非金属/);
  assert.ok(hints.some((h) => h.includes(propClue.text)));
  assert.ok(hints.some((h) => h.includes(usageClue.text)));
  assert.ok(!hints.some((h) => h.includes(originClue.text)));
});

test("正誤判定: 原子番号・元素記号・元素名・別名・表記揺れ・空入力", () => {
  const hydrogen = ELEMENT_BY_NUMBER.get(1);
  const silicon = ELEMENT_BY_NUMBER.get(14);
  const platinum = ELEMENT_BY_NUMBER.get(78);
  const gold = ELEMENT_BY_NUMBER.get(79);

  assert.equal(isAnswerCorrect("1", hydrogen, "number"), true);
  assert.equal(isAnswerCorrect("１", hydrogen, "number"), true);
  assert.equal(isAnswerCorrect("79番", gold, "number"), true);
  assert.equal(isAnswerCorrect("", hydrogen, "number"), false);
  assert.equal(isAnswerCorrect("abc", hydrogen, "number"), false);
  assert.equal(isAnswerCorrect("0", hydrogen, "number"), false);

  assert.equal(isAnswerCorrect("au", gold, "symbol"), true);
  assert.equal(isAnswerCorrect("Ａｕ", gold, "symbol"), true);
  assert.equal(isAnswerCorrect("Ag", gold, "symbol"), false);

  assert.equal(isAnswerCorrect("水素", hydrogen, "name"), true);
  assert.equal(isAnswerCorrect("すいそ", hydrogen, "name"), true);
  assert.equal(isAnswerCorrect("スイソ", hydrogen, "name"), true);
  assert.equal(isAnswerCorrect("hydrogen", hydrogen, "name"), true);
  assert.equal(isAnswerCorrect("シリコン", silicon, "name"), true);
  assert.equal(isAnswerCorrect("プラチナ", platinum, "name"), true);
  assert.equal(isAnswerCorrect("はっきん", platinum, "name"), true);
  assert.equal(normalizeAnswer("   ", "name"), "");
});

test("モード衝突解消・出題範囲・重複なしデッキ・4択生成", () => {
  assert.deepEqual(resolveModes("feature", "name", "questionMode"), {
    questionMode: "feature",
    answerMode: "name",
  });
  const resolved = resolveModes("name", "name", "questionMode");
  assert.notEqual(resolved.questionMode, resolved.answerMode);

  assert.equal(getScopeElements("basic20").length, 20);
  assert.equal(getScopeElements("standard36").length, 36);
  assert.ok(getScopeElements("major").length >= 40);
  assert.equal(getScopeElements("all").length, 118);
  assert.equal(getScopeElements("weak", [1, 6, 79]).length, 3);

  const pool = getScopeElements("basic20");
  const deck = buildDeck(pool, 15);
  assert.equal(deck.length, 15);
  assert.equal(new Set(deck.map((d) => d.number)).size, 15);

  const choices = buildChoices(ELEMENT_BY_NUMBER.get(10), pool, "name", 4);
  assert.equal(choices.length, 4);
  assert.equal(choices.filter((c) => c.isCorrect).length, 1);
  assert.equal(new Set(choices.map((c) => c.number)).size, 4);

  assert.equal(formatDuration(0), "00:00");
  assert.equal(formatDuration(125000), "02:05");
});

test("index.html と js/app.js の DOM ID 参照がすべて一致していること", () => {
  const html = fs.readFileSync(path.join(rootDir, "index.html"), "utf8");
  const appJs = fs.readFileSync(path.join(rootDir, "js", "app.js"), "utf8");

  const htmlIds = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]));
  const queriedIds = [...appJs.matchAll(/document\.querySelector\("#([^"]+)"\)/g)].map((m) => m[1]);

  const missing = queriedIds.filter((id) => !htmlIds.has(id));
  assert.deepEqual(missing, [], `index.html に存在しない ID が参照されています: ${missing.join(", ")}`);
});
