// Daily Trivia Ladder - Plain JavaScript Engine (No dependencies)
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
    return 'Trivia Ladder #' + ladderId + ': ' + rungs + '/10 ' + rank + '\n' + filled + empty + '\n' + cleanUrl;
  }

  function mountLadderGame(container, mode) {
    var ladders = window.TRIVIA_LADDERS || [];
    if (!ladders.length) return;
    var todayStr = getLocalDateString();
    var params = new URLSearchParams(window.location.search);
    var beatRaw = params.get('beat');
    var beat = (beatRaw !== null && /^\d+$/.test(beatRaw) && Number(beatRaw) <= 10) ? Number(beatRaw) : null;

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
