import React from 'react';
import { PlayerStats, getRankInfo } from '../game/rules';

interface StatsViewProps {
  stats: PlayerStats;
  onResetStats?: () => void;
}

export const StatsView: React.FC<StatsViewProps> = ({ stats }) => {
  const maxBucket = Math.max(1, ...stats.distribution);

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-6 pb-4 border-b border-slate-200">
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight m-0">Your Climbing Stats</h1>
        <p className="text-sm text-slate-600 mt-1 mb-0">
          Stored privately in your browser’s localStorage from your daily climbs. Practice rounds do not affect your streak.
        </p>
      </div>

      {/* Summary metric tiles */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="p-4 rounded-lg border border-slate-200 bg-slate-50/50">
          <div className="text-xs font-medium text-slate-600">Games played</div>
          <div
            data-testid="stat-games-played"
            className="text-3xl font-bold text-slate-900 tabular-nums mt-1"
          >
            {stats.gamesPlayed}
          </div>
        </div>
        <div className="p-4 rounded-lg border border-slate-200 bg-slate-50/50">
          <div className="text-xs font-medium text-slate-600">Current streak</div>
          <div
            data-testid="stat-current-streak"
            className="text-3xl font-bold text-teal-800 tabular-nums mt-1"
          >
            {stats.currentStreak} {stats.currentStreak === 1 ? 'day' : 'days'}
          </div>
        </div>
        <div className="p-4 rounded-lg border border-slate-200 bg-slate-50/50">
          <div className="text-xs font-medium text-slate-600">Best streak</div>
          <div
            data-testid="stat-best-streak"
            className="text-3xl font-bold text-slate-900 tabular-nums mt-1"
          >
            {stats.bestStreak} {stats.bestStreak === 1 ? 'day' : 'days'}
          </div>
        </div>
      </div>

      {/* Simple bar chart of rungs reached */}
      <section aria-labelledby="chart-heading" className="mb-8">
        <h2 id="chart-heading" className="text-lg font-semibold text-slate-900 mb-1">
          Rungs Reached Distribution
        </h2>
        <p className="text-xs text-slate-600 mb-4">
          How high you have climbed across your completed daily ladders (0 to 10 rungs).
        </p>

        <div className="space-y-2" role="list" aria-label="Bar chart of rungs reached">
          {[10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 0].map((rung) => {
            const count = stats.distribution[rung] || 0;
            const widthPct = count > 0 ? Math.max(8, Math.round((count / maxBucket) * 100)) : 0;
            const rankTitle = getRankInfo(rung).title;

            return (
              <div
                key={rung}
                role="listitem"
                className="flex items-center gap-3 text-sm tabular-nums"
              >
                <div className="w-20 text-right font-medium text-slate-700 shrink-0">
                  Rung {rung}
                </div>
                <div className="flex-1 h-7 bg-slate-100 rounded overflow-hidden flex items-center">
                  {count > 0 ? (
                    <div
                      style={{ width: `${widthPct}%` }}
                      className="h-full bg-teal-700 text-white text-xs font-semibold flex items-center justify-end px-2.5 transition-all"
                    >
                      {count}
                    </div>
                  ) : (
                    <span className="text-xs text-slate-400 px-2.5">0</span>
                  )}
                </div>
                <div className="w-24 text-xs text-slate-500 shrink-0">{rankTitle}</div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
