import fs from 'node:fs';
import path from 'node:path';
import { LADDERS } from '../src/game/laddersData';

const docsDir = path.resolve('docs');
const assetsDir = path.join(docsDir, 'assets');
fs.mkdirSync(assetsDir, { recursive: true });

// 1. Write docs/assets/ladders.js with all 30 ladders (300 questions)
const laddersJsContent = `// Daily Trivia Ladder - 30 Days of Ladders (300 General-Knowledge Questions)
window.TRIVIA_LADDERS = ${JSON.stringify(LADDERS, null, 2)};
`;
fs.writeFileSync(path.join(assetsDir, 'ladders.js'), laddersJsContent, 'utf-8');

// 2. Write docs/style.css (white background, system fonts, one accent color)
const styleCssContent = `/* Daily Trivia Ladder - Plain Kit Stylesheet */
:root {
  --bg: #ffffff;
  --surface: #f8fafc;
  --border: #e2e8f0;
  --text: #0f172a;
  --muted: #475569;
  --accent: #0f766e;
  --accent-hover: #115e59;
  --accent-light: #f0fdfa;
  --correct-bg: #ecfdf5;
  --correct-border: #059669;
  --wrong-bg: #fef2f2;
  --wrong-border: #dc2626;
}

* {
  box-sizing: border-box;
}

body {
  background: var(--bg);
  color: var(--text);
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
  line-height: 1.6;
  margin: 0;
  padding: 0;
}

.site-header {
  border-bottom: 1px solid var(--border);
  background: var(--bg);
}

.header-inner, .main-container, .footer-inner {
  max-width: 720px;
  margin: 0 auto;
  padding: 1rem 1.25rem;
}

.header-inner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.brand {
  font-weight: 700;
  font-size: 1.15rem;
  color: var(--text);
  text-decoration: none;
}

.top-nav {
  display: flex;
  flex-wrap: wrap;
  gap: 1.25rem;
}

.top-nav a {
  color: var(--muted);
  text-decoration: none;
  font-size: 0.92rem;
  font-weight: 500;
}

.top-nav a:hover, .top-nav a[aria-current="page"] {
  color: var(--accent);
  text-decoration: underline;
  text-underline-offset: 4px;
}

.rungs-bar {
  display: grid;
  grid-template-columns: repeat(10, 1fr);
  gap: 6px;
  margin: 1rem 0 1.5rem;
}

.rung-box {
  height: 34px;
  border: 1px solid var(--border);
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.8rem;
  background: var(--surface);
  color: var(--muted);
  font-variant-numeric: tabular-nums;
}

.rung-box.cleared {
  background: var(--accent);
  color: #fff;
  border-color: var(--accent);
  font-weight: 600;
}

.rung-box.current {
  border: 2px solid var(--accent);
  color: var(--accent);
  background: #fff;
  font-weight: 700;
}

.rung-box.failed {
  background: var(--wrong-bg);
  border-color: var(--wrong-border);
  color: #991b1b;
  font-weight: 600;
}

.choice-btn {
  display: flex;
  justify-content: space-between;
  width: 100%;
  text-align: left;
  padding: 0.85rem 1rem;
  margin-bottom: 0.65rem;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  background: #fff;
  color: var(--text);
  font-size: 1rem;
  cursor: pointer;
}

.choice-btn:hover:not(:disabled) {
  background: var(--surface);
  border-color: #94a3b8;
}

.choice-btn.correct {
  background: var(--correct-bg);
  border-color: var(--correct-border);
  font-weight: 600;
}

.choice-btn.wrong {
  background: var(--wrong-bg);
  border-color: var(--wrong-border);
}

.btn-primary {
  background: var(--accent);
  color: #fff;
  border: 1px solid var(--accent);
  padding: 0.65rem 1.15rem;
  border-radius: 8px;
  font-weight: 600;
  font-size: 0.92rem;
  cursor: pointer;
}

.btn-primary:hover {
  background: var(--accent-hover);
}

.btn-secondary {
  background: #fff;
  color: var(--accent);
  border: 1px solid var(--accent);
  padding: 0.65rem 1.15rem;
  border-radius: 8px;
  font-weight: 600;
  font-size: 0.92rem;
  cursor: pointer;
}

.card-box {
  padding: 1.25rem;
  border: 1px solid var(--border);
  border-radius: 8px;
  background: var(--surface);
  margin-top: 1rem;
}

.challenge-banner {
  padding: 0.9rem 1rem;
  border: 1px solid #99f6e4;
  background: var(--accent-light);
  border-radius: 8px;
  margin-bottom: 1.25rem;
  font-weight: 600;
}

.ad-spot {
  padding: 1rem;
  border: 1px dashed #cbd5e1;
  border-radius: 8px;
  background: var(--surface);
  text-align: center;
  font-size: 0.78rem;
  color: var(--muted);
}

.ad-gap-150 {
  margin-top: 150px;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.85rem;
  margin-bottom: 1.75rem;
}

.stat-tile {
  padding: 1rem;
  border: 1px solid var(--border);
  border-radius: 8px;
  background: var(--surface);
}

.stat-value {
  font-size: 1.75rem;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}

.bar-row {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 0.45rem;
  font-size: 0.88rem;
  font-variant-numeric: tabular-nums;
}

.bar-track {
  flex: 1;
  height: 26px;
  background: #f1f5f9;
  border-radius: 4px;
  overflow: hidden;
  display: flex;
  align-items: center;
}

.bar-fill {
  height: 100%;
  background: var(--accent);
  color: #fff;
  font-size: 0.78rem;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  padding: 0 8px;
}

.site-footer {
  border-top: 1px solid var(--border);
  margin-top: 4rem;
  background: var(--surface);
  font-size: 0.82rem;
  color: var(--muted);
}

.footer-inner {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 1rem;
}

.footer-links {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}

.footer-links a {
  color: var(--muted);
  text-decoration: none;
}

.footer-links a:hover {
  color: var(--text);
  text-decoration: underline;
}
`;
fs.writeFileSync(path.join(docsDir, 'style.css'), styleCssContent, 'utf-8');

// 3. Write docs/assets/app.js (plain JS game, practice, stats, sharing)
const appJsContent = `// Daily Trivia Ladder - Plain JavaScript Engine (No dependencies)
(function () {
  var STORAGE_KEY = 'trivia_ladder_stats_v1';

  function getRankInfo(rungs) {
    if (rungs <= 2) return { title: 'Warming up', message: 'Every climb starts at the bottom! Your brain is stretched and ready for the next run.' };
    if (rungs <= 4) return { title: 'Sharp', message: 'Nicely done! You cleared the opening stretch with confidence.' };
    if (rungs <= 6) return { title: 'Clever', message: 'Great climb! You made it past the halfway point where the air starts getting thin.' };
    if (rungs <= 8) return { title: 'Brilliant', message: 'Impressive work! Those upper rungs take real general-knowledge range.' };
    if (rungs === 9) return { title: 'Near genius', message: 'One step from the very top! That was an extraordinary climb.' };
    return { title: 'Summit', message: 'A flawless 10 out of 10! You planted your flag right at the peak today.' };
  }

  function getLocalDateString(d) {
    var dt = d || new Date();
    var y = dt.getFullYear();
    var m = String(dt.getMonth() + 1).padStart(2, '0');
    var day = String(dt.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + day;
  }

  function getPreviousDateString(dateStr) {
    var parts = dateStr.split('-').map(Number);
    var dt = new Date(parts[0], parts[1] - 1, parts[2]);
    dt.setDate(dt.getDate() - 1);
    return getLocalDateString(dt);
  }

  function getDailyLadderNumber(dateStr, total) {
    var parts = dateStr.split('-').map(Number);
    var target = Date.UTC(parts[0], parts[1] - 1, parts[2]);
    var epoch = Date.UTC(2026, 10, 20);
    var diffDays = Math.floor((target - epoch) / 86400000);
    var mod = ((diffDays % total) + total) % total;
    return mod + 1;
  }

  function loadStats() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.distribution) && parsed.distribution.length === 11) {
          return parsed;
        }
      }
    } catch (e) {}
    return {
      gamesPlayed: 0,
      currentStreak: 0,
      bestStreak: 0,
      lastPlayedDate: null,
      lastCompletedLadderId: null,
      lastTodayScore: null,
      distribution: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
    };
  }

  function saveStats(stats) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(stats));
    } catch (e) {}
  }

  function recordDailyResult(rungsReached, todayStr, ladderId) {
    var stats = loadStats();
    if (stats.lastPlayedDate === todayStr) return stats;
    var yesterday = getPreviousDateString(todayStr);
    var isConsecutive = stats.lastPlayedDate === yesterday;
    stats.currentStreak = isConsecutive ? stats.currentStreak + 1 : 1;
    stats.bestStreak = Math.max(stats.bestStreak, stats.currentStreak);
    stats.gamesPlayed += 1;
    stats.lastPlayedDate = todayStr;
    stats.lastCompletedLadderId = ladderId;
    stats.lastTodayScore = rungsReached;
    stats.distribution[rungsReached] = (stats.distribution[rungsReached] || 0) + 1;
    saveStats(stats);
    return stats;
  }

  function formatShareText(ladderId, rungs, url) {
    var rank = getRankInfo(rungs).title;
    var filled = '🟩'.repeat(rungs);
    var empty = '⬜'.repeat(10 - rungs);
    var cleanUrl = url.split('?')[0].split('#')[0];
    return 'Trivia Ladder #' + ladderId + ': ' + rungs + '/10 ' + rank + '\\n' + filled + empty + '\\n' + cleanUrl;
  }

  function mountLadderGame(container, mode) {
    var ladders = window.TRIVIA_LADDERS || [];
    if (!ladders.length) return;
    var todayStr = getLocalDateString();
    var params = new URLSearchParams(window.location.search);
    var beatRaw = params.get('beat');
    var beat = (beatRaw !== null && /^\\d+$/.test(beatRaw) && Number(beatRaw) <= 10) ? Number(beatRaw) : null;

    var dailyId = getDailyLadderNumber(todayStr, ladders.length);
    var activeId = mode === 'daily' ? dailyId : ((dailyId % ladders.length) + 1);
    var stats = loadStats();

    var currentRungIndex = 0;
    var selectedChoice = null;
    var isClimbOver = (mode === 'daily' && stats.lastPlayedDate === todayStr && stats.lastCompletedLadderId === activeId);
    var rungsReached = (isClimbOver && stats.lastTodayScore !== null) ? stats.lastTodayScore : 0;

    function getActiveLadder() {
      for (var i = 0; i < ladders.length; i++) {
        if (ladders[i].id === activeId) return ladders[i];
      }
      return ladders[0];
    }

    function render() {
      var ladder = getActiveLadder();
      var q = ladder.questions[currentRungIndex];
      var html = '';

      if (mode === 'daily' && beat !== null) {
        html += '<div class="challenge-banner">Your friend reached rung ' + beat + '. Can you beat it?</div>';
      }

      if (mode === 'practice') {
        html += '<div class="card-box" style="margin-bottom:1.25rem;display:flex;justify-content:space-between;align-items:center;">' +
          '<span><strong>Practice Mode:</strong> Playing Ladder #' + ladder.id + ' (does not affect streak)</span>' +
          '<button type="button" id="btn-random-ladder" class="btn-secondary" style="padding:0.35rem 0.75rem;font-size:0.82rem;">Random Past Ladder</button>' +
          '</div>';
      }

      html += '<h1>' + (mode === 'daily' ? "Today’s Climb · Trivia Ladder #" + ladder.id : "Practice Climb · Trivia Ladder #" + ladder.id) + '</h1>';
      html += '<p style="color:var(--muted);margin-top:-0.4rem;">10 questions from easy to hard. One wrong answer ends the climb.</p>';

      html += '<div class="rungs-bar">';
      for (var r = 0; r < 10; r++) {
        var cls = 'rung-box';
        if (r < rungsReached) cls += ' cleared';
        else if (!isClimbOver && r === currentRungIndex && selectedChoice !== null && selectedChoice !== q.answer) cls += ' failed';
        else if (isClimbOver && rungsReached < 10 && r === rungsReached) cls += ' failed';
        else if (!isClimbOver && r === currentRungIndex) cls += ' current';
        html += '<div class="' + cls + '">' + (r + 1) + '</div>';
      }
      html += '</div>';

      if (!isClimbOver) {
        html += '<div style="font-size:0.85rem;font-weight:600;color:var(--accent);">Rung ' + q.rung + ' of 10 · ' + q.topic + '</div>';
        html += '<h2 style="margin-top:0.35rem;">' + q.q + '</h2>';
        var letters = ['A', 'B', 'C', 'D'];
        for (var c = 0; c < 4; c++) {
          var bCls = 'choice-btn';
          if (selectedChoice !== null) {
            if (c === q.answer) bCls += ' correct';
            else if (c === selectedChoice) bCls += ' wrong';
          }
          html += '<button type="button" class="' + bCls + '" data-choice="' + c + '" ' + (selectedChoice !== null ? 'disabled' : '') + '>' +
            '<span><strong>' + letters[c] + '.</strong> ' + q.choices[c] + '</span>' +
            '</button>';
        }

        if (selectedChoice !== null) {
          var right = selectedChoice === q.answer;
          html += '<div class="card-box">' +
            '<p style="margin:0 0 0.5rem;font-weight:600;">' + (right ? 'Spot on!' : 'Good try! The correct answer was ' + q.choices[q.answer] + '.') + '</p>' +
            '<p style="margin:0 0 1rem;color:var(--muted);">' + q.why + '</p>' +
            '<button type="button" id="btn-next-rung" class="btn-primary">' +
            (right ? (currentRungIndex === 9 ? 'See Final Result' : 'Climb to Rung ' + (q.rung + 1)) : 'See Final Score') +
            '</button></div>';
        }
      } else {
        var rank = getRankInfo(rungsReached);
        var sharePreview = formatShareText(ladder.id, rungsReached, window.location.href);
        html += '<div class="card-box">' +
          '<h2>' + rungsReached + '/10 Rungs · Rank: ' + rank.title + '</h2>' +
          '<p>' + rank.message + '</p>' +
          '<pre style="background:#fff;padding:0.85rem;border:1px solid var(--border);border-radius:6px;overflow-x:auto;">' + sharePreview + '</pre>' +
          '<div style="display:flex;flex-wrap:wrap;gap:0.75rem;margin-top:1rem;">' +
          '<button type="button" id="btn-copy-result" class="btn-primary">Copy result</button>' +
          '<button type="button" id="btn-challenge-friend" class="btn-secondary">Challenge a friend</button>' +
          '</div>' +
          '<p style="font-size:0.8rem;color:var(--muted);margin-top:1rem;">Rank titles: 0-2 Warming up · 3-4 Sharp · 5-6 Clever · 7-8 Brilliant · 9 Near genius · 10 Summit</p>' +
          '</div>';
      }

      container.innerHTML = html;

      var choiceBtns = container.querySelectorAll('[data-choice]');
      choiceBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
          if (selectedChoice !== null) return;
          selectedChoice = Number(btn.getAttribute('data-choice'));
          if (selectedChoice === q.answer) {
            rungsReached += 1;
          }
          render();
        });
      });

      var nextBtn = container.querySelector('#btn-next-rung');
      if (nextBtn) {
        nextBtn.addEventListener('click', function () {
          if (selectedChoice === q.answer && currentRungIndex < 9) {
            currentRungIndex += 1;
            selectedChoice = null;
          } else {
            if (mode === 'daily') {
              recordDailyResult(rungsReached, todayStr, ladder.id);
            }
            isClimbOver = true;
          }
          render();
        });
      }

      var copyBtn = container.querySelector('#btn-copy-result');
      if (copyBtn) {
        copyBtn.addEventListener('click', function () {
          var txt = formatShareText(ladder.id, rungsReached, window.location.href);
          navigator.clipboard && navigator.clipboard.writeText(txt);
          copyBtn.textContent = 'Result copied!';
        });
      }

      var challBtn = container.querySelector('#btn-challenge-friend');
      if (challBtn) {
        challBtn.addEventListener('click', function () {
          var clean = window.location.href.split('?')[0].split('#')[0];
          var link = clean + '?beat=' + rungsReached;
          navigator.clipboard && navigator.clipboard.writeText(link);
          challBtn.textContent = 'Challenge link (?beat=' + rungsReached + ') copied!';
        });
      }

      var randBtn = container.querySelector('#btn-random-ladder');
      if (randBtn) {
        randBtn.addEventListener('click', function () {
          activeId = (activeId % ladders.length) + 1;
          currentRungIndex = 0;
          selectedChoice = null;
          rungsReached = 0;
          isClimbOver = false;
          render();
        });
      }
    }

    render();
  }

  function mountStats(container) {
    var stats = loadStats();
    var maxVal = Math.max.apply(null, [1].concat(stats.distribution));
    var html = '<h1>Your Climbing Stats</h1>' +
      '<p style="color:var(--muted);">Stored privately in your browser’s localStorage.</p>' +
      '<div class="stats-grid">' +
      '<div class="stat-tile"><div>Games played</div><div class="stat-value">' + stats.gamesPlayed + '</div></div>' +
      '<div class="stat-tile"><div>Current streak</div><div class="stat-value">' + stats.currentStreak + '</div></div>' +
      '<div class="stat-tile"><div>Best streak</div><div class="stat-value">' + stats.bestStreak + '</div></div>' +
      '</div>' +
      '<h2>Rungs Reached</h2>';

    for (var r = 10; r >= 0; r--) {
      var count = stats.distribution[r] || 0;
      var pct = count > 0 ? Math.max(8, Math.round((count / maxVal) * 100)) : 0;
      html += '<div class="bar-row">' +
        '<div style="width:65px;text-align:right;font-weight:600;">Rung ' + r + '</div>' +
        '<div class="bar-track">' +
        (count > 0 ? '<div class="bar-fill" style="width:' + pct + '%;">' + count + '</div>' : '<span style="padding:0 8px;color:#94a3b8;">0</span>') +
        '</div>' +
        '<div style="width:95px;color:var(--muted);font-size:0.8rem;">' + getRankInfo(r).title + '</div>' +
        '</div>';
    }
    container.innerHTML = html;
  }

  document.addEventListener('DOMContentLoaded', function () {
    var dailyRoot = document.getElementById('daily-ladder-root');
    if (dailyRoot) mountLadderGame(dailyRoot, 'daily');

    var practiceRoot = document.getElementById('practice-ladder-root');
    if (practiceRoot) mountLadderGame(practiceRoot, 'practice');

    var statsRoot = document.getElementById('stats-root');
    if (statsRoot) mountStats(statsRoot);
  });
})();
`;
fs.writeFileSync(path.join(assetsDir, 'app.js'), appJsContent, 'utf-8');

// Helper to wrap static HTML pages with consistent 5-link top menu and 4-trust-page footer
function buildHtmlPage(filename: string, title: string, activeNav: string, bodyContent: string): void {
  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${title} · Daily Trivia Ladder</title>
  <link rel="stylesheet" href="style.css" />
</head>
<body>
  <header class="site-header">
    <div class="header-inner">
      <a href="index.html" class="brand">Daily Trivia Ladder</a>
      <nav class="top-nav" aria-label="Primary navigation">
        <a href="index.html"${activeNav === 'today' ? ' aria-current="page"' : ''}>Today’s climb</a>
        <a href="practice.html"${activeNav === 'practice' ? ' aria-current="page"' : ''}>Practice</a>
        <a href="how-to-play.html"${activeNav === 'howto' ? ' aria-current="page"' : ''}>How to play</a>
        <a href="stats.html"${activeNav === 'stats' ? ' aria-current="page"' : ''}>Stats</a>
        <a href="about.html"${activeNav === 'about' ? ' aria-current="page"' : ''}>About</a>
      </nav>
    </div>
  </header>
  <main class="main-container">
${bodyContent}
  </main>
  <footer class="site-footer">
    <div class="footer-inner">
      <div>Daily Trivia Ladder · 30 Days of General-Knowledge Climbs</div>
      <nav class="footer-links" aria-label="Trust pages">
        <a href="about.html">About</a>
        <a href="contact.html">Contact</a>
        <a href="affiliate-disclosure.html">Affiliate Disclosure</a>
        <a href="privacy.html">Privacy</a>
      </nav>
    </div>
  </footer>
  <script src="assets/ladders.js"></script>
  <script src="assets/app.js"></script>
</body>
</html>
`;
  fs.writeFileSync(path.join(docsDir, filename), html, 'utf-8');
}

buildHtmlPage(
  'index.html',
  "Today's Climb",
  'today',
  `    <div id="daily-ladder-root"></div>
    <!-- AD SPOT: 150px gap under the game -->
    <div class="ad-spot ad-gap-150">AD SPOT (150px gap below the daily ladder)</div>`
);

buildHtmlPage(
  'practice.html',
  'Practice',
  'practice',
  `    <div id="practice-ladder-root"></div>
    <!-- AD SPOT: on Practice between ladders -->
    <div class="ad-spot" style="margin-top:2.5rem;">AD SPOT (Practice page between ladders)</div>`
);

buildHtmlPage(
  'how-to-play.html',
  'How to Play',
  'howto',
  `    <h1>How to Play Daily Trivia Ladder</h1>
    <p>Everyone gets the same numbered 10-question ladder each day. Questions climb from easy warm-ups on rungs 1–3 up to summit-level general knowledge on rung 10.</p>
    <p>One wrong answer ends the climb, and your score is how many rungs you reached. After each choice, you will see a short note on why the answer is right.</p>
    <h2>Rank Titles by Rungs Reached</h2>
    <ul>
      <li><strong>0–2 rungs:</strong> Warming up</li>
      <li><strong>3–4 rungs:</strong> Sharp</li>
      <li><strong>5–6 rungs:</strong> Clever</li>
      <li><strong>7–8 rungs:</strong> Brilliant</li>
      <li><strong>9 rungs:</strong> Near genius</li>
      <li><strong>10 rungs:</strong> Summit</li>
    </ul>
    <!-- AD SPOT: on How to play -->
    <div class="ad-spot" style="margin-top:2rem;">AD SPOT (How to play page)</div>`
);

buildHtmlPage(
  'stats.html',
  'Stats',
  'stats',
  `    <div id="stats-root"></div>`
);

buildHtmlPage(
  'about.html',
  'About',
  'about',
  `    <h1>About Daily Trivia Ladder</h1>
    <p>Daily Trivia Ladder is a daily general-knowledge climb built for curious readers who want a quick, fair brain game on a break. Every ladder mixes science, history, geography, language, food, sport, film, and music—with no trick questions and no fleeting current events.</p>
    <div class="card-box" style="font-size:0.85rem;">
      <strong>Affiliate Disclosure:</strong> If you buy a trivia board game through our recommended link below, we may earn a small commission at no extra cost to you. See our <a href="affiliate-disclosure.html">Affiliate Disclosure</a>.
    </div>
    <!-- AFFILIATE LINK: trivia board games (on About page only, with disclosure box above it) -->
    <div class="card-box">
      <h2 style="margin-top:0;">Recommended Trivia Board Games for Game Night</h2>
      <p>Enjoy climbing the daily ladder with friends? Bring general-knowledge trivia to your kitchen table with classic tabletop trivia board games.</p>
      <a href="#trivia-board-games" rel="sponsored noopener" class="btn-primary" style="display:inline-block;text-decoration:none;">Explore Trivia Board Games (Affiliate Link)</a>
    </div>`
);

buildHtmlPage(
  'contact.html',
  'Contact',
  'contact',
  `    <h1>Contact Us</h1>
    <p>Have a question, fact-check note, or feedback on a ladder? Email the quiz host desk at <a href="mailto:host@dailytrivialadder.example.com">host@dailytrivialadder.example.com</a> and include the Ladder number and Rung number.</p>`
);

buildHtmlPage(
  'affiliate-disclosure.html',
  'Affiliate Disclosure',
  'affiliate',
  `    <h1>Affiliate Disclosure</h1>
    <p>Daily Trivia Ladder is free to play. On our About page, we include one recommended spot for tabletop trivia board games. If you click an affiliate link and make a purchase, we may receive a small referral commission at no additional cost to you.</p>`
);

buildHtmlPage(
  'privacy.html',
  'Privacy Policy',
  'privacy',
  `    <h1>Privacy Policy</h1>
    <p>Daily Trivia Ladder has no server database and collects no personal accounts. Your streak and rungs-reached chart are saved only in your browser’s <code>localStorage</code>. Friend challenge links store the target score directly in the URL query parameter (<code>?beat=7</code>).</p>`
);

console.log('Successfully generated static GitHub Pages files in docs/ and docs/assets/ladders.js');
