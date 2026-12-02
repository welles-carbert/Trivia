import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getRankInfo,
  formatShareText,
  formatChallengeUrl,
  parseChallengeParam,
  createInitialStats,
  recordDailyGameResult,
  getDailyLadderNumber,
} from './rules';
import { LADDERS } from './laddersData';

test('LADDERS contains exactly 30 days of ladders (300 questions) with valid choices and answers', () => {
  assert.equal(LADDERS.length, 30);
  let totalQuestions = 0;
  for (let i = 0; i < LADDERS.length; i++) {
    const ladder = LADDERS[i];
    assert.equal(ladder.id, i + 1);
    assert.equal(ladder.questions.length, 10);
    for (let r = 0; r < 10; r++) {
      const q = ladder.questions[r];
      assert.equal(q.rung, r + 1);
      assert.equal(q.choices.length, 4);
      assert.ok(q.answer >= 0 && q.answer <= 3);
      assert.ok(q.q.length > 10);
      assert.ok(q.why.length > 10);
      totalQuestions++;
    }
  }
  assert.equal(totalQuestions, 300);
});

test('getRankInfo returns exact kind titles by rungs reached', () => {
  assert.equal(getRankInfo(0).title, 'Warming up');
  assert.equal(getRankInfo(1).title, 'Warming up');
  assert.equal(getRankInfo(2).title, 'Warming up');
  assert.equal(getRankInfo(3).title, 'Sharp');
  assert.equal(getRankInfo(4).title, 'Sharp');
  assert.equal(getRankInfo(5).title, 'Clever');
  assert.equal(getRankInfo(6).title, 'Clever');
  assert.equal(getRankInfo(7).title, 'Brilliant');
  assert.equal(getRankInfo(8).title, 'Brilliant');
  assert.equal(getRankInfo(9).title, 'Near genius');
  assert.equal(getRankInfo(10).title, 'Summit');
});

test('formatShareText outputs spoiler-free header, 10 squares, and clean URL', () => {
  const text = formatShareText(12, 7, 'https://example.com/docs/index.html?beat=5');
  const lines = text.split('\n');
  assert.equal(lines[0], 'Trivia Ladder #12: 7/10 Brilliant');
  assert.equal(lines[1], '🟩🟩🟩🟩🟩🟩🟩⬜⬜⬜');
  assert.equal(lines[2], 'https://example.com/docs/index.html');
});

test('formatChallengeUrl and parseChallengeParam round-trip score in URL', () => {
  const url = formatChallengeUrl(7, 12, 'https://example.com/?old=1');
  assert.equal(url, 'https://example.com/?beat=7&ladder=12');

  const parsed = parseChallengeParam('?beat=7&ladder=12');
  assert.equal(parsed.beat, 7);
  assert.equal(parsed.ladder, 12);

  const invalid = parseChallengeParam('?beat=99&ladder=0');
  assert.equal(invalid.beat, null);
  assert.equal(invalid.ladder, null);
});

test('recordDailyGameResult updates streak, best streak, and distribution bar chart', () => {
  let stats = createInitialStats();
  stats = recordDailyGameResult(stats, 7, '2026-12-01', 12, [0, 1, 2, 0, 1, 2, 3, 1]);
  assert.equal(stats.gamesPlayed, 1);
  assert.equal(stats.currentStreak, 1);
  assert.equal(stats.bestStreak, 1);
  assert.equal(stats.distribution[7], 1);

  // Duplicate play on same day does not double-count
  stats = recordDailyGameResult(stats, 10, '2026-12-01', 12);
  assert.equal(stats.gamesPlayed, 1);
  assert.equal(stats.distribution[7], 1);

  // Next consecutive day increments streak
  stats = recordDailyGameResult(stats, 9, '2026-12-02', 13);
  assert.equal(stats.gamesPlayed, 2);
  assert.equal(stats.currentStreak, 2);
  assert.equal(stats.bestStreak, 2);
  assert.equal(stats.distribution[9], 1);

  // Skipped day resets currentStreak to 1 but keeps bestStreak at 2
  stats = recordDailyGameResult(stats, 4, '2026-12-05', 16);
  assert.equal(stats.gamesPlayed, 3);
  assert.equal(stats.currentStreak, 1);
  assert.equal(stats.bestStreak, 2);
  assert.equal(stats.distribution[4], 1);
});

test('getDailyLadderNumber returns 1..30 and 12 on 2026-12-01', () => {
  assert.equal(getDailyLadderNumber('2026-12-01', 30), 12);
  const num = getDailyLadderNumber('2026-12-20', 30);
  assert.ok(num >= 1 && num <= 30);
});
