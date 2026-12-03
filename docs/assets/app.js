// Daily Trivia Ladder: plain JavaScript, no libraries.
(function () {
  // Ladder #1 plays on this date. Set it to the day the site goes live.
  // After TRIVIA_LADDERS.length days the ladders start over from #1.
  var LAUNCH_DATE = '2026-11-20';

  var STATS_KEY = 'trivia_ladder_stats_v1';
  var PROGRESS_KEY = 'trivia_ladder_progress_v1';
  var LETTERS = ['A', 'B', 'C', 'D'];

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  function getRankInfo(rungs) {
    if (rungs <= 2) return { title: 'Warming up', message: 'Every climb starts at the bottom. Tomorrow is a fresh ladder.' };
    if (rungs <= 4) return { title: 'Sharp', message: 'Nicely done. You cleared the opening stretch with confidence.' };
    if (rungs <= 6) return { title: 'Clever', message: 'Great climb. You made it past the halfway point, where the air gets thin.' };
    if (rungs <= 8) return { title: 'Brilliant', message: 'Impressive. Those upper rungs take real range.' };
    if (rungs === 9) return { title: 'Near genius', message: 'One step from the top. That was an extraordinary climb.' };
    return { title: 'Summit', message: 'A perfect 10 out of 10. You planted your flag at the peak today.' };
  }

  function dateString(d) {
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  function dayNumber(str) {
    var p = str.split('-').map(Number);
    return Math.floor(Date.UTC(p[0], p[1] - 1, p[2]) / 86400000);
  }

  function previousDate(str) {
    var p = str.split('-').map(Number);
    return dateString(new Date(p[0], p[1] - 1, p[2] - 1));
  }

  function read(key) {
    try { return JSON.parse(localStorage.getItem(key)); } catch (e) { return null; }
  }

  function write(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {}
  }

  function loadStats() {
    var s = read(STATS_KEY);
    if (s && Array.isArray(s.distribution) && s.distribution.length === 11) return s;
    return { gamesPlayed: 0, currentStreak: 0, bestStreak: 0, lastPlayedDate: null, lastCompletedLadderId: null, lastTodayScore: null, distribution: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0] };
  }

  function recordDailyResult(rungs, today, ladderId) {
    var s = loadStats();
    if (s.lastPlayedDate === today) return;
    s.currentStreak = s.lastPlayedDate === previousDate(today) ? s.currentStreak + 1 : 1;
    s.bestStreak = Math.max(s.bestStreak, s.currentStreak);
    s.gamesPlayed += 1;
    s.lastPlayedDate = today;
    s.lastCompletedLadderId = ladderId;
    s.lastTodayScore = rungs;
    s.distribution[rungs] += 1;
    write(STATS_KEY, s);
    write(PROGRESS_KEY, null);
  }

  function siteHome() {
    return window.location.href.split('?')[0].split('#')[0].replace(/[^\/]*$/, '');
  }

  function shareText(ladderId, rungs) {
    return 'Trivia Ladder #' + ladderId + ': ' + rungs + '/10 ' + getRankInfo(rungs).title + '\n' +
      '🟩'.repeat(rungs) + '⬜'.repeat(10 - rungs) + '\n' + siteHome();
  }

  function copy(text, btn, doneLabel) {
    function done() { btn.textContent = doneLabel; }
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) {}
      document.body.removeChild(ta);
      btn.textContent = ok ? doneLabel : 'Copy failed. Select the text above.';
    }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done, fallback);
    } else {
      fallback();
    }
  }

  function mountLadderGame(container, mode) {
    var ladders = window.TRIVIA_LADDERS || [];
    if (!ladders.length) return;
    var total = ladders.length;
    var today = dateString(new Date());
    var daysIn = dayNumber(today) - dayNumber(LAUNCH_DATE);
    var dailyId = (((daysIn % total) + total) % total) + 1;

    var beatRaw = new URLSearchParams(window.location.search).get('beat');
    var beat = (beatRaw !== null && /^\d{1,2}$/.test(beatRaw) && Number(beatRaw) <= 10) ? Number(beatRaw) : null;

    // Practice only uses ladders whose day has already passed, never today's or a future one.
    function pastIds() {
      var ids = [];
      for (var i = 1; i <= total; i++) {
        if (i === dailyId) continue;
        if (daysIn >= total || i < dailyId) ids.push(i);
      }
      if (!ids.length) for (var j = 1; j <= total; j++) if (j !== dailyId) ids.push(j);
      return ids;
    }

    function randomPastId(exclude) {
      var ids = pastIds().filter(function (id) { return id !== exclude; });
      return ids.length ? ids[Math.floor(Math.random() * ids.length)] : pastIds()[0];
    }

    var activeId = mode === 'daily' ? dailyId : randomPastId(null);
    var rungIndex = 0;
    var rungsReached = 0;
    var selected = null;
    var over = false;

    if (mode === 'daily') {
      var stats = loadStats();
      if (stats.lastPlayedDate === today && stats.lastCompletedLadderId === activeId) {
        over = true;
        rungsReached = stats.lastTodayScore || 0;
      } else {
        var prog = read(PROGRESS_KEY);
        if (prog && prog.date === today && prog.id === activeId) {
          rungIndex = prog.rungs;
          rungsReached = prog.rungs;
        }
      }
    }

    function ladder() {
      for (var i = 0; i < total; i++) if (ladders[i].id === activeId) return ladders[i];
      return ladders[0];
    }

    function render() {
      var l = ladder();
      var q = l.questions[rungIndex];
      var h = '';

      if (mode === 'daily' && beat !== null) {
        h += '<div class="challenge-banner">Your friend reached rung ' + beat + '. Can you beat it?' +
          (over ? ' You reached rung ' + rungsReached + '.' : '') + '</div>';
      }

      if (mode === 'practice') {
        h += '<div class="practice-bar"><span>Practice ladder #' + l.id + '. Does not count toward your streak.</span>' +
          '<button type="button" id="btn-another" class="btn-secondary btn-small">Another ladder</button></div>';
      }

      h += '<p class="ladder-label">' + (mode === 'daily' ? 'Trivia Ladder #' + l.id + ' · ' + today : 'Trivia Ladder #' + l.id) + '</p>';

      h += '<div class="rungs-bar" aria-label="Rungs climbed: ' + rungsReached + ' of 10">';
      for (var r = 0; r < 10; r++) {
        var cls = 'rung-box';
        if (r < rungsReached) cls += ' cleared';
        else if (over && rungsReached < 10 && r === rungsReached) cls += ' failed';
        else if (!over && r === rungIndex && selected !== null && selected !== q.answer) cls += ' failed';
        else if (!over && r === rungIndex) cls += ' current';
        h += '<div class="' + cls + '">' + (r + 1) + '</div>';
      }
      h += '</div>';

      if (!over) {
        h += '<p class="rung-meta">Rung ' + q.rung + ' of 10 · ' + esc(q.topic) + '</p>';
        h += '<h2 class="question">' + esc(q.q) + '</h2>';
        for (var c = 0; c < 4; c++) {
          var bCls = 'choice-btn';
          if (selected !== null) {
            if (c === q.answer) bCls += ' correct';
            else if (c === selected) bCls += ' wrong';
          }
          h += '<button type="button" class="' + bCls + '" data-choice="' + c + '"' + (selected !== null ? ' disabled' : '') + '>' +
            '<strong>' + LETTERS[c] + '.</strong> ' + esc(q.choices[c]) + '</button>';
        }
        if (selected !== null) {
          var right = selected === q.answer;
          h += '<div class="card-box" aria-live="polite">' +
            '<p class="verdict">' + (right ? 'Spot on!' : 'Good try. The answer was ' + esc(q.choices[q.answer]) + '.') + '</p>' +
            '<p class="why">' + esc(q.why) + '</p>' +
            '<button type="button" id="btn-next" class="btn-primary">' +
            (right ? (rungIndex === 9 ? 'See your result' : 'Climb to rung ' + (q.rung + 1)) : 'See your result') +
            '</button></div>';
        }
      } else {
        var rank = getRankInfo(rungsReached);
        h += '<div class="card-box result">' +
          '<h2>' + rungsReached + '/10 rungs · ' + rank.title + '</h2>' +
          '<p>' + rank.message + '</p>';
        if (mode === 'daily') {
          h += '<pre class="share-preview">' + esc(shareText(l.id, rungsReached)) + '</pre>' +
            '<div class="btn-row">' +
            '<button type="button" id="btn-copy" class="btn-primary">Copy result</button>' +
            '<button type="button" id="btn-challenge" class="btn-secondary">Challenge a friend</button>' +
            '</div>' +
            '<p class="small">A new ladder appears at midnight your time. Want more now? <a href="practice.html">Play a practice ladder</a>.</p>';
        } else {
          h += '<div class="btn-row"><button type="button" id="btn-again" class="btn-primary">Play another ladder</button></div>';
        }
        h += '</div>';
      }

      container.innerHTML = h;

      container.querySelectorAll('[data-choice]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          if (selected !== null) return;
          selected = Number(btn.getAttribute('data-choice'));
          var right = selected === q.answer;
          if (right) rungsReached += 1;
          if (mode === 'daily') {
            if (!right || rungIndex === 9) recordDailyResult(rungsReached, today, l.id);
            else write(PROGRESS_KEY, { date: today, id: l.id, rungs: rungsReached });
          }
          render();
          var next = container.querySelector('#btn-next');
          if (next) next.focus({ preventScroll: true });
        });
      });

      var nextBtn = container.querySelector('#btn-next');
      if (nextBtn) nextBtn.addEventListener('click', function () {
        if (selected === q.answer && rungIndex < 9) {
          rungIndex += 1;
          selected = null;
        } else {
          over = true;
        }
        render();
        container.scrollIntoView({ block: 'start', behavior: 'smooth' });
      });

      var copyBtn = container.querySelector('#btn-copy');
      if (copyBtn) copyBtn.addEventListener('click', function () {
        copy(shareText(l.id, rungsReached), copyBtn, 'Result copied');
      });

      var challBtn = container.querySelector('#btn-challenge');
      if (challBtn) challBtn.addEventListener('click', function () {
        copy(siteHome() + '?beat=' + rungsReached, challBtn, 'Challenge link copied');
      });

      function newPractice() {
        activeId = randomPastId(activeId);
        rungIndex = 0;
        rungsReached = 0;
        selected = null;
        over = false;
        render();
      }
      var another = container.querySelector('#btn-another');
      if (another) another.addEventListener('click', newPractice);
      var again = container.querySelector('#btn-again');
      if (again) again.addEventListener('click', newPractice);
    }

    render();
  }

  function mountStats(container) {
    var s = loadStats();
    var maxVal = Math.max.apply(null, [1].concat(s.distribution));
    var h = '<div class="stats-grid">' +
      '<div class="stat-tile"><div>Games played</div><div class="stat-value">' + s.gamesPlayed + '</div></div>' +
      '<div class="stat-tile"><div>Current streak</div><div class="stat-value">' + s.currentStreak + '</div></div>' +
      '<div class="stat-tile"><div>Best streak</div><div class="stat-value">' + s.bestStreak + '</div></div>' +
      '</div><h2>Rungs reached</h2>';
    for (var r = 10; r >= 0; r--) {
      var count = s.distribution[r] || 0;
      var pct = count > 0 ? Math.max(8, Math.round((count / maxVal) * 100)) : 0;
      h += '<div class="bar-row"><div class="bar-label">' + r + '</div><div class="bar-track">' +
        (count > 0 ? '<div class="bar-fill" style="width:' + pct + '%">' + count + '</div>' : '<span class="bar-zero">0</span>') +
        '</div><div class="bar-rank">' + getRankInfo(r).title + '</div></div>';
    }
    container.innerHTML = h;
  }

  document.addEventListener('DOMContentLoaded', function () {
    var d = document.getElementById('daily-ladder-root');
    if (d) mountLadderGame(d, 'daily');
    var p = document.getElementById('practice-ladder-root');
    if (p) mountLadderGame(p, 'practice');
    var st = document.getElementById('stats-root');
    if (st) mountStats(st);
  });
})();
