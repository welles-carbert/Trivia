import React, { useState, useEffect } from 'react';
import {
  Ladder,
  getRankInfo,
  formatShareText,
  formatChallengeUrl,
} from '../game/rules';

interface LadderGameProps {
  ladder: Ladder;
  mode: 'daily' | 'practice';
  challengeBeat: number | null;
  alreadyCompletedToday?: boolean;
  savedScore?: number | null;
  onDailyFinish?: (score: number, answers: number[]) => void;
  onGoToPractice?: () => void;
  onNextPracticeLadder?: () => void;
}

export const LadderGame: React.FC<LadderGameProps> = ({
  ladder,
  mode,
  challengeBeat,
  alreadyCompletedToday = false,
  savedScore = null,
  onDailyFinish,
  onGoToPractice,
  onNextPracticeLadder,
}) => {
  const [currentRungIndex, setCurrentRungIndex] = useState<number>(0);
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null);
  const [rungsReached, setRungsReached] = useState<number>(
    alreadyCompletedToday && savedScore !== null ? savedScore : 0
  );
  const [isClimbOver, setIsClimbOver] = useState<boolean>(alreadyCompletedToday);
  const [answersHistory, setAnswersHistory] = useState<number[]>([]);
  const [copyFeedback, setCopyFeedback] = useState<'none' | 'result' | 'challenge'>('none');

  // Reset state when ladder changes (e.g., new practice ladder)
  useEffect(() => {
    if (mode === 'practice') {
      setCurrentRungIndex(0);
      setSelectedChoice(null);
      setRungsReached(0);
      setIsClimbOver(false);
      setAnswersHistory([]);
      setCopyFeedback('none');
    } else if (alreadyCompletedToday && savedScore !== null) {
      setRungsReached(savedScore);
      setIsClimbOver(true);
    }
  }, [ladder.id, mode, alreadyCompletedToday, savedScore]);

  const currentQuestion = ladder.questions[currentRungIndex];
  const isAnswered = selectedChoice !== null;
  const isCorrect = isAnswered && selectedChoice === currentQuestion.answer;

  const handleSelectChoice = (choiceIndex: number) => {
    if (isAnswered || isClimbOver) return;
    setSelectedChoice(choiceIndex);
    const nextHistory = [...answersHistory, choiceIndex];
    setAnswersHistory(nextHistory);

    const right = choiceIndex === currentQuestion.answer;
    if (right) {
      const nextScore = rungsReached + 1;
      setRungsReached(nextScore);
    }
  };

  const handleContinue = () => {
    if (!isAnswered) return;
    if (isCorrect) {
      if (currentRungIndex === 9) {
        if (mode === 'daily' && onDailyFinish) {
          onDailyFinish(10, answersHistory);
        }
        setIsClimbOver(true);
      } else {
        setCurrentRungIndex(currentRungIndex + 1);
        setSelectedChoice(null);
      }
    } else {
      if (mode === 'daily' && onDailyFinish) {
        onDailyFinish(rungsReached, answersHistory);
      }
      setIsClimbOver(true);
    }
  };

  const copyToClipboard = async (text: string, type: 'result' | 'challenge') => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      setCopyFeedback(type);
      setTimeout(() => setCopyFeedback('none'), 3000);
    } catch {
      setCopyFeedback(type);
    }
  };

  const handleCopyResult = () => {
    const shareText = formatShareText(ladder.id, rungsReached, window.location.href);
    copyToClipboard(shareText, 'result');
  };

  const handleChallengeFriend = () => {
    const challengeUrl = formatChallengeUrl(rungsReached, ladder.id, window.location.href);
    copyToClipboard(challengeUrl, 'challenge');
  };

  const rankInfo = getRankInfo(rungsReached);

  return (
    <div className="max-w-2xl mx-auto">
      {/* Challenge a friend banner when ?beat=X is in the URL */}
      {challengeBeat !== null && (
        <div
          data-testid="challenge-banner"
          className="mb-6 p-4 rounded-lg border border-teal-200 bg-teal-50/70 text-slate-900"
        >
          <p className="font-semibold text-base m-0">
            Your friend reached rung {challengeBeat}. Can you beat it?
          </p>
          {isClimbOver && (
            <p className="text-sm text-slate-700 mt-1 mb-0">
              {rungsReached > challengeBeat
                ? `You climbed to rung ${rungsReached} and beat their score!`
                : rungsReached === challengeBeat
                ? `You tied right at rung ${rungsReached}!`
                : `You reached rung ${rungsReached} this time.`}
            </p>
          )}
        </div>
      )}

      {/* Ladder header and 10-rung visual tracker */}
      <div className="mb-6 pb-4 border-b border-slate-200">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight m-0">
              {mode === 'daily'
                ? `Today’s Climb · Trivia Ladder #${ladder.id}`
                : `Practice Climb · Trivia Ladder #${ladder.id}`}
            </h1>
            <p className="text-sm text-slate-600 mt-1 mb-0">
              {mode === 'daily'
                ? '10 questions from easy to hard. One wrong answer ends the climb.'
                : 'Practice round from the 30-day archive. Does not affect your daily streak.'}
            </p>
          </div>
          <div className="text-sm font-medium text-slate-700 tabular-nums">
            Rungs climbed: <span className="font-bold text-teal-800">{rungsReached}/10</span>
          </div>
        </div>

        {/* 10 Rung progress squares */}
        <div
          className="grid grid-cols-10 gap-1.5"
          aria-label={`Ladder progress: ${rungsReached} of 10 rungs climbed`}
        >
          {ladder.questions.map((q, idx) => {
            const isCleared = idx < rungsReached;
            const isCurrent = !isClimbOver && idx === currentRungIndex;
            const isFailed =
              (isAnswered && !isCorrect && idx === currentRungIndex) ||
              (isClimbOver && rungsReached < 10 && idx === rungsReached);

            let bgClass = 'bg-slate-100 text-slate-500 border-slate-200';
            if (isCleared) {
              bgClass = 'bg-teal-700 text-white border-teal-700 font-semibold';
            } else if (isFailed) {
              bgClass = 'bg-red-100 text-red-800 border-red-300 font-semibold';
            } else if (isCurrent) {
              bgClass = 'bg-white text-teal-900 border-teal-700 ring-2 ring-teal-700/20 font-bold';
            }

            return (
              <div
                key={q.rung}
                className={`h-9 rounded flex items-center justify-center text-xs border tabular-nums transition-colors ${bgClass}`}
                title={`Rung ${q.rung}: ${q.topic}`}
              >
                {q.rung}
              </div>
            );
          })}
        </div>
      </div>

      {/* Active question or End-of-climb result card */}
      {!isClimbOver ? (
        <section aria-labelledby="question-heading" className="bg-white">
          <div className="flex items-center justify-between text-xs text-slate-600 mb-2">
            <span className="font-semibold text-teal-800">
              Rung {currentQuestion.rung} of 10 · {currentQuestion.topic}
            </span>
            <span>
              {currentQuestion.rung <= 3
                ? 'Warm-up rung'
                : currentQuestion.rung <= 6
                ? 'Mid-ladder climb'
                : currentQuestion.rung <= 8
                ? 'Upper climb'
                : 'Summit stretch'}
            </span>
          </div>

          <h2
            id="question-heading"
            className="text-xl font-semibold text-slate-900 leading-snug mb-5"
          >
            {currentQuestion.q}
          </h2>

          <div className="space-y-3" role="group" aria-label="Answer choices">
            {currentQuestion.choices.map((choiceText, idx) => {
              const letter = ['A', 'B', 'C', 'D'][idx];
              let btnStyle =
                'border-slate-300 bg-white hover:bg-slate-50 hover:border-slate-400 text-slate-900';

              if (isAnswered) {
                if (idx === currentQuestion.answer) {
                  btnStyle = 'border-emerald-600 bg-emerald-50 text-emerald-950 font-semibold';
                } else if (idx === selectedChoice && idx !== currentQuestion.answer) {
                  btnStyle = 'border-red-600 bg-red-50 text-red-950';
                } else {
                  btnStyle = 'border-slate-200 bg-slate-50/60 text-slate-500';
                }
              }

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={isAnswered}
                  onClick={() => handleSelectChoice(idx)}
                  className={`w-full text-left px-4 py-3.5 rounded-lg border text-base transition-colors flex items-baseline justify-between gap-3 cursor-pointer disabled:cursor-default ${btnStyle}`}
                >
                  <span>
                    <span className="font-mono font-semibold mr-2.5 text-sm">{letter}.</span>
                    {choiceText}
                  </span>
                  {isAnswered && idx === currentQuestion.answer && (
                    <span className="text-xs font-semibold text-emerald-800 shrink-0">
                      Correct answer
                    </span>
                  )}
                  {isAnswered && idx === selectedChoice && idx !== currentQuestion.answer && (
                    <span className="text-xs font-semibold text-red-800 shrink-0">
                      Your pick
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* One short line on why the answer is right + Next action */}
          {isAnswered && (
            <div
              data-testid="answer-explanation"
              className={`mt-5 p-4 rounded-lg border ${
                isCorrect
                  ? 'bg-emerald-50/70 border-emerald-200 text-slate-900'
                  : 'bg-amber-50/70 border-amber-200 text-slate-900'
              }`}
            >
              <p className="font-semibold text-sm m-0">
                {isCorrect
                  ? currentRungIndex === 9
                    ? 'Spot on! You just reached the Summit!'
                    : `Spot on! That takes you to rung ${rungsReached}.`
                  : `Good try! The right answer was ${currentQuestion.choices[currentQuestion.answer]}.`}
              </p>
              <p className="text-sm text-slate-700 mt-1.5 mb-4">{currentQuestion.why}</p>

              <button
                type="button"
                onClick={handleContinue}
                className="px-5 py-2.5 rounded-lg font-semibold text-sm text-white bg-teal-700 hover:bg-teal-800 transition-colors cursor-pointer"
              >
                {isCorrect
                  ? currentRungIndex === 9
                    ? 'See Final Result'
                    : `Climb to Rung ${currentQuestion.rung + 1}`
                  : 'See Final Score'}
              </button>
            </div>
          )}
        </section>
      ) : (
        /* End of Climb Result Card */
        <section
          aria-labelledby="result-heading"
          data-testid="end-result-card"
          className="p-6 rounded-xl border border-slate-200 bg-slate-50/60"
        >
          <div className="text-xs font-semibold text-teal-800 mb-1">
            {mode === 'daily' ? `Trivia Ladder #${ladder.id} Complete` : `Practice Ladder #${ladder.id} Complete`}
          </div>
          <h2 id="result-heading" className="text-2xl font-bold text-slate-900 m-0">
            {rungsReached}/10 Rungs · Rank: {rankInfo.title}
          </h2>
          <p className="text-base text-slate-700 mt-2 mb-4">{rankInfo.message}</p>

          {/* Visual emoji preview matching what Copy Result produces */}
          <div className="p-3.5 rounded-lg bg-white border border-slate-200 font-mono text-sm text-slate-800 mb-5 select-all">
            <div>
              Trivia Ladder #{ladder.id}: {rungsReached}/10 {rankInfo.title}
            </div>
            <div className="my-1 tracking-wider text-base" aria-label={`${rungsReached} filled squares and ${10 - rungsReached} empty squares`}>
              {'🟩'.repeat(rungsReached)}
              {'⬜'.repeat(10 - rungsReached)}
            </div>
            <div className="text-xs text-slate-500 truncate">
              {typeof window !== 'undefined'
                ? window.location.href.split('?')[0].split('#')[0]
                : 'https://dailytrivialadder.example.com'}
            </div>
          </div>

          {/* Sharing Buttons (Primary focus) */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleCopyResult}
              className="px-5 py-2.5 rounded-lg font-semibold text-sm text-white bg-teal-700 hover:bg-teal-800 transition-colors cursor-pointer"
            >
              {copyFeedback === 'result' ? 'Result copied to clipboard!' : 'Copy result'}
            </button>

            <button
              type="button"
              onClick={handleChallengeFriend}
              className="px-5 py-2.5 rounded-lg font-semibold text-sm text-teal-900 bg-white border border-teal-700 hover:bg-teal-50 transition-colors cursor-pointer"
            >
              {copyFeedback === 'challenge'
                ? `Challenge link (?beat=${rungsReached}) copied!`
                : 'Challenge a friend'}
            </button>

            {mode === 'daily' && onGoToPractice && (
              <button
                type="button"
                onClick={onGoToPractice}
                className="px-4 py-2.5 rounded-lg font-medium text-sm text-slate-700 hover:text-slate-900 hover:bg-slate-200/60 transition-colors cursor-pointer"
              >
                Play a practice ladder
              </button>
            )}

            {mode === 'practice' && onNextPracticeLadder && (
              <button
                type="button"
                onClick={onNextPracticeLadder}
                className="px-4 py-2.5 rounded-lg font-medium text-sm text-slate-700 hover:text-slate-900 bg-white border border-slate-300 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                Try another random ladder
              </button>
            )}
          </div>

          {/* Rank title ladder reference key */}
          <div className="mt-6 pt-4 border-t border-slate-200 text-xs text-slate-600">
            <span className="font-semibold text-slate-800">Ladder Rank Titles: </span>
            0–2 Warming up · 3–4 Sharp · 5–6 Clever · 7–8 Brilliant · 9 Near genius · 10 Summit
          </div>
        </section>
      )}
    </div>
  );
};
