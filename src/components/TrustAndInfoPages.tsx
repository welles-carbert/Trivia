import React from 'react';

export const HowToPlayView: React.FC<{ onStartDaily: () => void; onStartPractice: () => void }> = ({
  onStartDaily,
  onStartPractice,
}) => {
  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-6 pb-4 border-b border-slate-200">
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight m-0">How to Play</h1>
        <p className="text-sm text-slate-600 mt-1 mb-0">
          A five-minute daily climb through general knowledge—built to make your brain feel great.
        </p>
      </div>

      <div className="space-y-6 text-base text-slate-800 leading-relaxed">
        <section>
          <h2 className="text-lg font-semibold text-slate-900 mb-2">1. Everyone climbs the same daily ladder</h2>
          <p className="m-0 text-slate-700">
            Each day features one numbered 10-question ladder. Every player gets the exact same 10 multiple-choice
            questions in the same order, covering science, history, geography, language, food, sport, film, and music.
            We never ask about fleeting current events or facts that go out of date.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-slate-900 mb-2">2. From warm-up to summit—one slip ends the climb</h2>
          <p className="m-0 text-slate-700">
            The first three rungs are friendly warm-ups on purpose so everyone starts on solid footing. From rung 4
            onward, the climb gets steeper. After every choice you’ll see a short note on why the answer is right.
            <strong> One wrong answer ends your climb</strong>, and your score for the day is how many rungs you reached.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-slate-900 mb-2">3. Kind rank titles for every score</h2>
          <p className="mb-3 text-slate-700">
            Whether you slip early or plant your flag at the peak, every score earns an encouraging rank title:
          </p>
          <ul className="list-none p-0 m-0 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm">
            <li className="p-3 rounded-lg border border-slate-200 bg-slate-50/50">
              <strong className="text-slate-900">0–2 Rungs:</strong> Warming up
            </li>
            <li className="p-3 rounded-lg border border-slate-200 bg-slate-50/50">
              <strong className="text-slate-900">3–4 Rungs:</strong> Sharp
            </li>
            <li className="p-3 rounded-lg border border-slate-200 bg-slate-50/50">
              <strong className="text-slate-900">5–6 Rungs:</strong> Clever
            </li>
            <li className="p-3 rounded-lg border border-slate-200 bg-slate-50/50">
              <strong className="text-slate-900">7–8 Rungs:</strong> Brilliant
            </li>
            <li className="p-3 rounded-lg border border-slate-200 bg-slate-50/50">
              <strong className="text-slate-900">9 Rungs:</strong> Near genius
            </li>
            <li className="p-3 rounded-lg border border-teal-200 bg-teal-50/60">
              <strong className="text-teal-950">10 Rungs:</strong> Summit
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-slate-900 mb-2">4. Share your climb or challenge a friend</h2>
          <p className="m-0 text-slate-700">
            At the end of a climb, click <strong>Copy result</strong> to copy a spoiler-free summary with your green
            rung squares and the site link. Or click <strong>Challenge a friend</strong> to copy a special link with
            your score in the URL (like <code>?beat=7</code>)—when your friend opens it, they’ll see{' '}
            <em>“Your friend reached rung 7. Can you beat it?”</em> right above the ladder.
          </p>
        </section>

        <div className="pt-2 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={onStartDaily}
            className="px-5 py-2.5 rounded-lg font-semibold text-sm text-white bg-teal-700 hover:bg-teal-800 transition-colors cursor-pointer"
          >
            Play Today’s Climb
          </button>
          <button
            type="button"
            onClick={onStartPractice}
            className="px-5 py-2.5 rounded-lg font-semibold text-sm text-slate-800 bg-white border border-slate-300 hover:bg-slate-50 transition-colors cursor-pointer"
          >
            Try Practice Mode
          </button>
        </div>

        {/* AD SPOT on How to play as required by build rules */}
        <div
          data-testid="ad-spot-how-to-play"
          className="mt-10 p-4 rounded-lg border border-dashed border-slate-300 bg-slate-50/50 text-center text-xs text-slate-500"
        >
          {/* AD SPOT: HOW TO PLAY */}
          <span>AD SPOT · Sponsored placement slot</span>
        </div>
      </div>
    </div>
  );
};

export const AboutView: React.FC<{ onNavigate: (page: 'affiliate' | 'contact' | 'privacy') => void }> = ({
  onNavigate,
}) => {
  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-6 pb-4 border-b border-slate-200">
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight m-0">About Daily Trivia Ladder</h1>
        <p className="text-sm text-slate-600 mt-1 mb-0">
          Built for curious readers on a break who want a fair, well-checked general-knowledge quiz.
        </p>
      </div>

      <div className="space-y-5 text-base text-slate-800 leading-relaxed">
        <p className="m-0 text-slate-700">
          Daily Trivia Ladder is a lightweight, fast-loading daily trivia game. We designed it around a simple idea:
          most online quizzes are either way too easy or punishingly obscure from question one. A ladder fixes both—the
          first three rungs welcome everyone in, and each step higher rewards broad general knowledge across eight
          timeless categories.
        </p>

        <p className="m-0 text-slate-700">
          There are no accounts to create, no servers tracking your personal history, and no fake percentile stats.
          Your streak and rung distribution live exclusively in your browser’s local storage, and friend challenges
          work purely through the URL link you share.
        </p>

        <h2 className="text-lg font-semibold text-slate-900 pt-2 mb-1">Our Question Standards</h2>
        <p className="m-0 text-slate-700">
          All 30 ladders (300 questions) are written in clear US English for adults and teens, avoiding trick wording
          and ephemeral pop-culture trivia that expires after a month. Every answer includes a one-line explanation so
          even a missed rung leaves you with a great fact to take away.
        </p>

        {/* Disclosure Box REQUIRED directly above the Affiliate Link spot on the About page */}
        <div
          data-testid="affiliate-disclosure-box"
          className="mt-8 p-4 rounded-lg border border-slate-300 bg-slate-50 text-xs text-slate-700"
        >
          <strong>Affiliate Disclosure:</strong> If you click a recommended board game link below and make a purchase,
          we may earn a small commission at no additional cost to you. Read our full{' '}
          <button
            type="button"
            onClick={() => onNavigate('affiliate')}
            className="underline text-teal-800 font-medium cursor-pointer bg-transparent border-0 p-0"
          >
            Affiliate Disclosure
          </button>{' '}
          for details.
        </div>

        {/* One AFFILIATE LINK spot on the About page only (trivia board games) */}
        <div
          data-testid="affiliate-link-spot"
          className="p-5 rounded-lg border border-slate-200 bg-white"
        >
          {/* AFFILIATE LINK: TRIVIA BOARD GAMES */}
          <div className="text-xs font-semibold text-teal-800 mb-1">Tabletop Picks for Quiz Nights</div>
          <h3 className="text-base font-bold text-slate-900 m-0">
            Classic Trivia Board Games for Family &amp; Living Room Game Nights
          </h3>
          <p className="text-sm text-slate-600 mt-1.5 mb-3">
            Love climbing the daily ladder with friends? Bring general-knowledge trivia to your kitchen table with
            well-crafted tabletop quiz boxes like <em>Trivial Pursuit: Classic Edition</em>, <em>Wits &amp; Wagers</em>,
            and <em>Smart Ass</em>.
          </p>
          <a
            href="#trivia-board-games-affiliate"
            rel="sponsored noopener"
            onClick={(e) => {
              e.preventDefault();
            }}
            className="inline-block px-4 py-2 rounded-lg text-xs font-semibold text-white bg-teal-700 hover:bg-teal-800 transition-colors"
          >
            Browse Recommended Trivia Board Games (Affiliate Link)
          </a>
        </div>
      </div>
    </div>
  );
};

export const ContactView: React.FC = () => {
  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-6 pb-4 border-b border-slate-200">
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight m-0">Contact Us</h1>
        <p className="text-sm text-slate-600 mt-1 mb-0">
          Spotted a typo on a rung or want to suggest a great general-knowledge question?
        </p>
      </div>
      <div className="space-y-4 text-base text-slate-700 leading-relaxed">
        <p className="m-0">
          We stand behind every answer in our 300-question archive, and we welcome fact-check notes, accessibility
          feedback, or question suggestions from fellow trivia fans.
        </p>
        <div className="p-4 rounded-lg border border-slate-200 bg-slate-50/60 text-sm">
          <p className="m-0">
            <strong>Editorial &amp; Fact-Check Desk:</strong>{' '}
            <a href="mailto:host@dailytrivialadder.example.com" className="text-teal-800 underline">
              host@dailytrivialadder.example.com
            </a>
          </p>
          <p className="mt-2 mb-0 text-slate-600">
            When writing about a specific question, please mention the <strong>Ladder #</strong> and{' '}
            <strong>Rung #</strong> (1–10) so we can review it right away.
          </p>
        </div>
      </div>
    </div>
  );
};

export const AffiliateDisclosureView: React.FC = () => {
  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-6 pb-4 border-b border-slate-200">
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight m-0">Affiliate Disclosure</h1>
        <p className="text-sm text-slate-600 mt-1 mb-0">
          How Daily Trivia Ladder stays free to play with no subscriptions or paywalls.
        </p>
      </div>
      <div className="space-y-4 text-base text-slate-700 leading-relaxed">
        <p className="m-0">
          Daily Trivia Ladder is completely free for readers. To help cover domain and hosting costs, this site
          includes clearly marked display ad spots (always separated by at least a 150px gap below the daily game so
          you never click an ad by mistake) and a single tabletop trivia board game recommendation spot on our About
          page.
        </p>
        <p className="m-0">
          In compliance with FTC guidelines, please assume that any link marked as an <em>Affiliate Link</em> on the
          About page is an affiliate link. If you click on it and purchase an item, we may receive a small referral
          commission at zero extra cost to you. We only recommend classic trivia board games that fit the spirit of
          friendly general-knowledge play.
        </p>
      </div>
    </div>
  );
};

export const PrivacyView: React.FC = () => {
  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-6 pb-4 border-b border-slate-200">
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight m-0">Privacy Policy</h1>
        <p className="text-sm text-slate-600 mt-1 mb-0">
          Static, local-first design with no user accounts or personal data databases.
        </p>
      </div>
      <div className="space-y-4 text-base text-slate-700 leading-relaxed">
        <h2 className="text-lg font-semibold text-slate-900 mb-1">1. Local Browser Storage Only</h2>
        <p className="m-0">
          Daily Trivia Ladder is a static website. We do not run a database server or collect personal accounts. Your
          games played, current streak, best streak, and bar chart of rungs reached are saved strictly in your own
          browser’s <code>localStorage</code> under the key <code>trivia_ladder_stats_v1</code>. You can clear this
          data at any time by clearing your browser’s site data.
        </p>
        <h2 className="text-lg font-semibold text-slate-900 mb-1">2. Challenge Links</h2>
        <p className="m-0">
          When you use the <strong>Challenge a friend</strong> button, your score is encoded directly in the URL query
          string (for example, <code>?beat=7</code>). No score or identity is stored on any server.
        </p>
        <h2 className="text-lg font-semibold text-slate-900 mb-1">3. General Audience</h2>
        <p className="m-0">
          This site is written for a general audience of adults and teens (ages 13 and up) in US English.
        </p>
      </div>
    </div>
  );
};
