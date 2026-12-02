/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import {
  PlayerStats,
  createInitialStats,
  getLocalDateString,
  getDailyLadderNumber,
  recordDailyGameResult,
  parseChallengeParam,
} from './game/rules';
import { LADDERS, getLadderById } from './game/laddersData';
import { LadderGame } from './components/LadderGame';
import { StatsView } from './components/StatsView';
import {
  HowToPlayView,
  AboutView,
  ContactView,
  AffiliateDisclosureView,
  PrivacyView,
} from './components/TrustAndInfoPages';

type ActivePage =
  | 'today'
  | 'practice'
  | 'howto'
  | 'stats'
  | 'about'
  | 'contact'
  | 'affiliate'
  | 'privacy';

const STORAGE_KEY = 'trivia_ladder_stats_v1';

function loadStatsFromStorage(): PlayerStats {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialStats();
    const parsed = JSON.parse(raw);
    if (
      typeof parsed.gamesPlayed === 'number' &&
      Array.isArray(parsed.distribution) &&
      parsed.distribution.length === 11
    ) {
      return parsed as PlayerStats;
    }
    return createInitialStats();
  } catch {
    return createInitialStats();
  }
}

function saveStatsToStorage(stats: PlayerStats) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stats));
  } catch {
    // Ignore storage quota errors in restricted frames
  }
}

export default function App() {
  const [activePage, setActivePage] = useState<ActivePage>('today');
  const [stats, setStats] = useState<PlayerStats>(() => loadStatsFromStorage());

  const todayStr = useMemo(() => getLocalDateString(), []);
  const challengeParams = useMemo(
    () => parseChallengeParam(typeof window !== 'undefined' ? window.location.search : ''),
    []
  );

  const dailyLadderId = useMemo(() => {
    if (challengeParams.ladder !== null) {
      return challengeParams.ladder;
    }
    return getDailyLadderNumber(todayStr, LADDERS.length);
  }, [todayStr, challengeParams.ladder]);

  const dailyLadder = useMemo(() => getLadderById(dailyLadderId), [dailyLadderId]);

  // Practice mode picks a random ladder from past days (different from today's ladder)
  const [practiceLadderId, setPracticeLadderId] = useState<number>(() => {
    const candidates = LADDERS.map((l) => l.id).filter((id) => id !== dailyLadderId);
    return candidates[0] || 1;
  });

  const pickNextPracticeLadder = () => {
    const candidates = LADDERS.map((l) => l.id).filter(
      (id) => id !== dailyLadderId && id !== practiceLadderId
    );
    const nextId =
      candidates[Math.floor(Math.random() * candidates.length)] ||
      ((practiceLadderId % LADDERS.length) + 1);
    setPracticeLadderId(nextId);
  };

  const practiceLadder = useMemo(() => getLadderById(practiceLadderId), [practiceLadderId]);

  useEffect(() => {
    document.body.dataset.state = 'playing';
  }, []);

  const handleDailyFinish = (score: number, answers: number[]) => {
    setStats((prev) => {
      const updated = recordDailyGameResult(prev, score, todayStr, dailyLadder.id, answers);
      saveStatsToStorage(updated);
      return updated;
    });
  };

  const alreadyCompletedToday =
    stats.lastPlayedDate === todayStr && stats.lastCompletedLadderId === dailyLadder.id;

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      {/* Top Bar Contract: Brand wordmark + at most 5 menu links (Today's climb, Practice, How to play, Stats, About) + Streak indicator */}
      <header className="border-b border-slate-200 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-4 sm:gap-8">
          <a
            href="#today"
            onClick={(e) => {
              e.preventDefault();
              setActivePage('today');
            }}
            className="text-lg font-bold tracking-tight text-slate-900 no-underline whitespace-nowrap shrink-0"
          >
            Daily Trivia Ladder
          </a>

          <nav
            aria-label="Primary navigation"
            className="flex flex-wrap items-center gap-4 sm:gap-6 text-sm font-medium text-slate-600"
          >
            <a
              href="#today"
              onClick={(e) => {
                e.preventDefault();
                setActivePage('today');
              }}
              aria-current={activePage === 'today' ? 'page' : undefined}
              className={`whitespace-nowrap shrink-0 transition-colors no-underline ${
                activePage === 'today'
                  ? 'text-teal-800 font-semibold underline underline-offset-4'
                  : 'hover:text-slate-900'
              }`}
            >
              Today’s climb
            </a>
            <a
              href="#practice"
              onClick={(e) => {
                e.preventDefault();
                setActivePage('practice');
              }}
              aria-current={activePage === 'practice' ? 'page' : undefined}
              className={`whitespace-nowrap shrink-0 transition-colors no-underline ${
                activePage === 'practice'
                  ? 'text-teal-800 font-semibold underline underline-offset-4'
                  : 'hover:text-slate-900'
              }`}
            >
              Practice
            </a>
            <a
              href="#how-to-play"
              onClick={(e) => {
                e.preventDefault();
                setActivePage('howto');
              }}
              aria-current={activePage === 'howto' ? 'page' : undefined}
              className={`whitespace-nowrap shrink-0 transition-colors no-underline ${
                activePage === 'howto'
                  ? 'text-teal-800 font-semibold underline underline-offset-4'
                  : 'hover:text-slate-900'
              }`}
            >
              How to play
            </a>
            <a
              href="#stats"
              onClick={(e) => {
                e.preventDefault();
                setActivePage('stats');
              }}
              aria-current={activePage === 'stats' ? 'page' : undefined}
              className={`whitespace-nowrap shrink-0 transition-colors no-underline ${
                activePage === 'stats'
                  ? 'text-teal-800 font-semibold underline underline-offset-4'
                  : 'hover:text-slate-900'
              }`}
            >
              Stats
            </a>
            <a
              href="#about"
              onClick={(e) => {
                e.preventDefault();
                setActivePage('about');
              }}
              aria-current={activePage === 'about' ? 'page' : undefined}
              className={`whitespace-nowrap shrink-0 transition-colors no-underline ${
                activePage === 'about'
                  ? 'text-teal-800 font-semibold underline underline-offset-4'
                  : 'hover:text-slate-900'
              }`}
            >
              About
            </a>
          </nav>

          <div className="shrink-0">
            <button
              type="button"
              onClick={() => setActivePage('stats')}
              className="px-3.5 py-1.5 rounded-lg text-xs font-semibold text-teal-900 bg-teal-50 border border-teal-200 hover:bg-teal-100 transition-colors whitespace-nowrap shrink-0 tabular-nums cursor-pointer"
            >
              Streak: {stats.currentStreak} {stats.currentStreak === 1 ? 'day' : 'days'}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-8">
        {activePage === 'today' && (
          <div>
            <LadderGame
              ladder={dailyLadder}
              mode="daily"
              challengeBeat={challengeParams.beat}
              alreadyCompletedToday={alreadyCompletedToday}
              savedScore={stats.lastTodayScore}
              onDailyFinish={handleDailyFinish}
              onGoToPractice={() => setActivePage('practice')}
            />

            {/* Mandatory 150px gap under the daily game before AD SPOT */}
            <div style={{ marginTop: '150px' }} data-testid="ad-spot-daily-game">
              {/* AD SPOT: BELOW DAILY GAME (150px GAP) */}
              <div className="max-w-2xl mx-auto p-4 rounded-lg border border-dashed border-slate-300 bg-slate-50/50 text-center text-xs text-slate-500">
                <span>AD SPOT · 150px safety gap below daily ladder</span>
              </div>
            </div>
          </div>
        )}

        {activePage === 'practice' && (
          <div>
            <div className="max-w-2xl mx-auto mb-6 p-3.5 rounded-lg border border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs text-slate-700">
                <strong>Practice Archive:</strong> Playing Ladder #{practiceLadder.id} of 30 (300 questions total).
                Practice climbs do not count toward your daily streak.
              </div>
              <div className="flex items-center gap-2">
                <label htmlFor="practice-ladder-select" className="text-xs font-medium text-slate-600">
                  Jump to:
                </label>
                <select
                  id="practice-ladder-select"
                  value={practiceLadderId}
                  onChange={(e) => setPracticeLadderId(Number(e.target.value))}
                  className="text-xs border border-slate-300 rounded px-2 py-1 bg-white text-slate-800"
                >
                  {LADDERS.map((l) => (
                    <option key={l.id} value={l.id}>
                      Ladder #{l.id}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={pickNextPracticeLadder}
                  className="px-3 py-1 rounded text-xs font-semibold text-teal-900 bg-teal-50 border border-teal-200 hover:bg-teal-100 transition-colors cursor-pointer"
                >
                  Random Ladder
                </button>
              </div>
            </div>

            <LadderGame
              ladder={practiceLadder}
              mode="practice"
              challengeBeat={null}
              onNextPracticeLadder={pickNextPracticeLadder}
            />

            {/* AD SPOT on Practice between ladders */}
            <div className="max-w-2xl mx-auto mt-12" data-testid="ad-spot-practice">
              {/* AD SPOT: PRACTICE BETWEEN LADDERS */}
              <div className="p-4 rounded-lg border border-dashed border-slate-300 bg-slate-50/50 text-center text-xs text-slate-500">
                <span>AD SPOT · Practice page placement between ladders</span>
              </div>
            </div>
          </div>
        )}

        {activePage === 'howto' && (
          <HowToPlayView
            onStartDaily={() => setActivePage('today')}
            onStartPractice={() => setActivePage('practice')}
          />
        )}

        {activePage === 'stats' && <StatsView stats={stats} />}

        {activePage === 'about' && (
          <AboutView onNavigate={(page) => setActivePage(page)} />
        )}

        {activePage === 'contact' && <ContactView />}

        {activePage === 'affiliate' && <AffiliateDisclosureView />}

        {activePage === 'privacy' && <PrivacyView />}
      </main>

      {/* Footer with all four trust pages (about, contact, affiliate disclosure, privacy) */}
      <footer className="border-t border-slate-200 bg-slate-50/50 mt-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-600">
          <div>
            Daily Trivia Ladder · 30 Days of General-Knowledge Climbs (300 Questions)
          </div>
          <nav aria-label="Trust and legal pages" className="flex flex-wrap items-center gap-5">
            <a
              href="#about"
              onClick={(e) => {
                e.preventDefault();
                setActivePage('about');
              }}
              className="hover:text-slate-900 underline-offset-4 hover:underline"
            >
              About
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                setActivePage('contact');
              }}
              className="hover:text-slate-900 underline-offset-4 hover:underline"
            >
              Contact
            </a>
            <a
              href="#affiliate-disclosure"
              onClick={(e) => {
                e.preventDefault();
                setActivePage('affiliate');
              }}
              className="hover:text-slate-900 underline-offset-4 hover:underline"
            >
              Affiliate Disclosure
            </a>
            <a
              href="#privacy"
              onClick={(e) => {
                e.preventDefault();
                setActivePage('privacy');
              }}
              className="hover:text-slate-900 underline-offset-4 hover:underline"
            >
              Privacy Policy
            </a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
