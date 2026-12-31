import React, { useEffect, useState } from 'react';
import { Volume2, ChevronLeft, ChevronRight, Check, ArrowLeft, ArrowRight } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../lib/api';
import { getClassTheme } from './theme';
import { shuffled } from './questMaths';
import type { QuizQuestion } from './questTypes';
import { SpeakButton } from './SpeakButton';
import { canSpeak, setSound, speak, stopSpeaking } from './voice';
import { Button, EmptyState, Pic, PageHeader, ProgressBar, Skeleton, StarRow, T, PRESS } from './ui';

/**
 * Stories — six for each class, read page by page, then a short quiz.
 *
 * Stories come from the games catalog (engine `story`), so a finished story,
 * its stars and the reward are saved by the same code as every game. They used
 * to be four fixed stories in this file, the same for every class, and the
 * stars and "Read" ticks vanished when the page was refreshed.
 */

interface Story {
  gameId: string;
  engine: string;
  name: string;
  icon: string;
  subject: string;
  stars: number;
  params: { pages: string[]; questions: QuizQuestion[]; minutes?: number };
}

/** The right answer is written first in every question, so mix them. */
const deal = (story: Story) => story.params.questions.map((q) => ({ q: q.q, correct: q.o[q.a], options: shuffled(q.o) }));

export const Batch1Stories: React.FC = () => {
  const { currentClass } = useApp();
  const { refreshUser } = useAuth();
  const theme = getClassTheme(currentClass);

  const [stories, setStories] = useState<Story[] | null>(null);
  const [loadError, setLoadError] = useState(false);
  const [activeTab, setActiveTab] = useState('All');
  const [selectedStory, setSelectedStory] = useState<Story | null>(null);
  const [currentPage, setCurrentPage] = useState(0);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  // Quiz states
  const [quiz, setQuiz] = useState<ReturnType<typeof deal>>([]);
  const [isQuizMode, setIsQuizMode] = useState(false);
  const [currentQuizQuestion, setCurrentQuizQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [quizScore, setQuizScore] = useState(0);
  const [isQuizFinished, setIsQuizFinished] = useState(false);
  // What the server said about the result: never claim a reward it didn't give.
  const [saved, setSaved] = useState<'saving' | 'failed' | number>('saving');

  useEffect(() => {
    let cancelled = false;
    api.get<{ games: Story[] }>('/student/games')
      .then((res) => { if (!cancelled) setStories(res.games.filter((g) => g.engine === 'story')); })
      .catch(() => { if (!cancelled) setLoadError(true); });
    return () => { cancelled = true; };
  }, []);

  const tabs = ['All', ...Array.from(new Set((stories ?? []).map((s) => s.subject)))];
  const filteredStories = (stories ?? []).filter(s => activeTab === 'All' || s.subject === activeTab);

  const startReading = (story: Story) => {
    setSelectedStory(story);
    setQuiz(deal(story));
    setCurrentPage(0);
    setIsQuizMode(false);
    setIsQuizFinished(false);
    setQuizScore(0);
    setSelectedAnswer(null);
    setCurrentQuizQuestion(0);
  };

  /** Reads the page with the computer's own voice. */
  const readAloud = () => {
    if (!selectedStory) return;
    setSound(true);
    setIsPlayingAudio(true);
    speak(selectedStory.params.pages[currentPage], () => setIsPlayingAudio(false));
  };

  // Turning the page, starting the quiz or leaving stops the voice.
  useEffect(() => () => {
    stopSpeaking();
    setIsPlayingAudio(false);
  }, [selectedStory, currentPage, isQuizMode]);

  const total = quiz.length || 1;
  const earnedStars = Math.floor((quizScore / total) * 3);

  const save = async (story: Story, stars: number, score: number) => {
    setSaved('saving');
    try {
      const res = await api.post<{ xpGained: number }>(`/student/games/${story.gameId}/attempts`, { stars, score });
      setSaved(res.xpGained);
      if (res.xpGained > 0) void refreshUser();
      setStories((list) => list && list.map((s) => (s.gameId === story.gameId ? { ...s, stars: Math.max(s.stars, stars) } : s)));
    } catch {
      setSaved('failed');
    }
  };

  const handleNextPage = () => {
    if (!selectedStory) return;
    if (currentPage < selectedStory.params.pages.length - 1) {
      setCurrentPage(prev => prev + 1);
    }
  };

  const handlePrevPage = () => {
    if (currentPage > 0) {
      setCurrentPage(prev => prev - 1);
    }
  };

  const handleAnswerClick = (option: string) => {
    if (selectedAnswer !== null || !selectedStory) return;
    setSelectedAnswer(option);

    const correctAns = quiz[currentQuizQuestion].correct;
    if (option === correctAns) {
      setQuizScore(prev => prev + 1);
    }
  };

  const advanceQuiz = () => {
    if (!selectedStory) return;
    setSelectedAnswer(null);
    if (currentQuizQuestion < quiz.length - 1) {
      setCurrentQuizQuestion(prev => prev + 1);
    } else {
      setIsQuizFinished(true);
      void save(selectedStory, earnedStars, quizScore);
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.7 }
      });
    }
  };

  return (
    <div className="flex flex-col gap-5 select-none anim-fade-up">
      {selectedStory ? (
        /* ── Reading / quiz ── */
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between gap-3">
            <Button tone="quiet" onClick={() => setSelectedStory(null)} icon={<ArrowLeft size={20} strokeWidth={3} />}>
              Back
            </Button>
            <span
              className="px-3.5 py-2 font-display font-black text-sm"
              style={{ borderRadius: 999, background: T.surface.sunk, color: T.ink.muted }}
            >
              {selectedStory.subject}
            </span>
          </div>

          <div className="bg-white p-5 sm:p-8" style={{ borderRadius: T.radius.md, boxShadow: T.shadow.card }}>
            {!isQuizMode ? (
              /* STORY READING MODE */
              <div className="flex flex-col gap-8">
                <div
                  className="h-44 flex items-center justify-center anim-float"
                  style={{ borderRadius: T.radius.md, background: `linear-gradient(160deg, ${theme.accent}26, ${theme.accent}0d)` }}
                >
                  <Pic emoji={selectedStory.icon} size={104} />
                </div>

                {/* Progress dots */}
                <div className="flex justify-center items-center gap-1.5">
                  {selectedStory.params.pages.map((_, idx) => (
                    <span
                      key={idx}
                      className="rounded-full transition-all"
                      style={{
                        width: currentPage === idx ? 11 : 8,
                        height: currentPage === idx ? 11 : 8,
                        background: currentPage === idx ? theme.accent : T.surface.line,
                      }}
                    />
                  ))}
                </div>

                {/* Story page content */}
                <div className="px-2 sm:px-4 text-center max-w-2xl mx-auto">
                  <h3 className="font-display font-black text-2xl mb-4" style={{ color: T.ink.strong }}>
                    {selectedStory.name}
                  </h3>
                  <p className="text-lg md:text-xl leading-relaxed font-semibold" style={{ color: T.ink.muted }}>
                    {selectedStory.params.pages[currentPage]}
                  </p>
                </div>

                {/* Audio & page controls */}
                <div
                  className="flex items-center justify-between gap-3 pt-6"
                  style={{ borderTop: `1px solid ${T.surface.line}` }}
                >
                  <button
                    type="button"
                    onClick={readAloud}
                    disabled={isPlayingAudio || !canSpeak()}
                    className={`inline-flex items-center gap-2 px-4 font-display font-black text-sm ${isPlayingAudio ? 'animate-pulse' : PRESS}`}
                    style={{
                      height: 48, borderRadius: T.radius.sm,
                      background: isPlayingAudio ? theme.accent : T.surface.sunk,
                      color: isPlayingAudio ? '#FFFFFF' : T.ink.strong,
                    }}
                  >
                    <Volume2 size={16} />
                    {isPlayingAudio ? 'Playing…' : 'Read Aloud'}
                  </button>

                  <div className="flex items-center gap-2.5">
                    <PageNavButton onClick={handlePrevPage} disabled={currentPage === 0} label="Previous page">
                      <ChevronLeft size={18} />
                    </PageNavButton>

                    <span className="font-bold text-sm hidden sm:inline" style={{ color: T.ink.faint }}>
                      Page {currentPage + 1} of {selectedStory.params.pages.length}
                    </span>

                    {currentPage < selectedStory.params.pages.length - 1 ? (
                      <PageNavButton onClick={handleNextPage} label="Next page">
                        <ChevronRight size={18} />
                      </PageNavButton>
                    ) : (
                      <Button tone="primary" onClick={() => setIsQuizMode(true)}>
                        Take the Quiz!
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              /* STORY QUIZ MODE */
              <div className="flex flex-col gap-6 max-w-xl mx-auto">
                {!isQuizFinished ? (
                  <div className="flex flex-col gap-6">
                    <div>
                      <span className="font-display font-black text-sm tracking-[.1em] uppercase" style={{ color: T.ink.faint }}>
                        Question {currentQuizQuestion + 1} of {quiz.length}
                      </span>
                      <ProgressBar value={currentQuizQuestion + 1} max={quiz.length} className="mt-1.5" />
                    </div>

                    <div className="flex items-center gap-3">
                      <SpeakButton text={`${quiz[currentQuizQuestion].q} ${quiz[currentQuizQuestion].options.join(', or ')}?`} size={48} />
                      <h3 className="font-display font-black text-xl leading-snug" style={{ color: T.ink.strong }}>
                        {quiz[currentQuizQuestion].q}
                      </h3>
                    </div>

                    <div className="flex flex-col gap-2.5">
                      {quiz[currentQuizQuestion].options.map((opt) => {
                        const correctAns = quiz[currentQuizQuestion].correct;
                        const isSelected = selectedAnswer === opt;
                        const isCorrect = opt === correctAns;

                        let bg: string = '#FFFFFF';
                        let color: string = T.ink.strong;
                        let border: string = T.surface.line;
                        let anim = '';
                        if (selectedAnswer !== null) {
                          if (isCorrect) {
                            bg = '#3FCB6E'; color = '#FFFFFF'; border = 'transparent'; anim = 'animate-glow-green';
                          } else if (isSelected) {
                            bg = '#F0554C'; color = '#FFFFFF'; border = 'transparent'; anim = 'animate-game-shake';
                          } else {
                            bg = T.surface.sunk; color = T.ink.faint; border = T.surface.line;
                          }
                        }

                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => handleAnswerClick(opt)}
                            disabled={selectedAnswer !== null}
                            className={`w-full text-left py-4 px-5 font-display font-bold text-lg ${PRESS} ${anim}`}
                            style={{ borderRadius: T.radius.sm, background: bg, color, border: `2px solid ${border}` }}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>

                    {selectedAnswer !== null && (
                      <Button tone="primary" block onClick={advanceQuiz}>
                        {currentQuizQuestion < quiz.length - 1 ? 'Next Question' : 'Finish Quiz'}
                      </Button>
                    )}
                  </div>
                ) : (
                  /* QUIZ SCORE SCREEN */
                  <div className="text-center flex flex-col items-center gap-5 py-6 anim-fade-up">
                    <Pic emoji="🏆" size={72} />

                    <div>
                      <h3 className="font-display font-black text-2xl" style={{ color: T.ink.strong }}>
                        {quizScore === total ? 'Perfect Score!' : earnedStars >= 2 ? 'Great effort!' : 'Keep practicing!'}
                      </h3>
                      <p className="text-sm font-bold mt-1" style={{ color: T.ink.muted }}>
                        {quizScore} of {total} right.
                      </p>
                    </div>

                    <StarRow earned={earnedStars} size={40} />

                    <div
                      className="w-full flex justify-between items-center px-5 py-3.5"
                      style={{ borderRadius: T.radius.sm, background: '#FFF3D6' }}
                    >
                      <span className="font-display font-black text-sm" style={{ color: '#96690A' }}>STAR REWARD</span>
                      <span className="font-display font-black text-sm" style={{ color: '#96690A' }}>{saved === 'saving' ? '…' : saved === 'failed' ? 'Not saved' : saved > 0 ? `+${saved} ⭐` : 'Already won'}</span>
                    </div>

                    {saved === 'failed' && (
                      <Button tone="amber" block onClick={() => void save(selectedStory, earnedStars, quizScore)}>
                        Couldn&rsquo;t save. Try again
                      </Button>
                    )}
                    <Button tone="secondary" block onClick={() => setSelectedStory(null)}>
                      Back to Stories
                    </Button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      ) : (
        /* ── Story list ── */
        <>
          <PageHeader emoji="📖" artKey="nav-stories" title="Stories" hint="Pick a story and read along" />

          <div className="flex gap-2.5 flex-wrap" role="tablist" aria-label="Choose a subject">
            {tabs.map((tab) => {
              const on = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => setActiveTab(tab)}
                  className={`font-display font-black text-sm sm:text-base px-5 ${PRESS}`}
                  style={{
                    minHeight: 52,
                    borderRadius: T.radius.sm,
                    background: on ? theme.accent : '#FFFFFF',
                    color: on ? '#FFFFFF' : T.ink.strong,
                    border: `2px solid ${on ? theme.accent : T.surface.line}`,
                    boxShadow: `0 3px 0 ${on ? theme.accentDark : '#CBDDE9'}`,
                  }}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          {loadError ? (
            <EmptyState emoji="😅" title="Uh-oh, the stories won't load!" body="Ask a grown-up to try again." action={{ label: 'Back home', to: '/batch1/home' }} />
          ) : !stories ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">{[1, 2, 3, 4].map((n) => <Skeleton key={n} height={150} />)}</div>
          ) : stories.length === 0 ? (
            <EmptyState emoji="📖" title="No stories yet!" action={{ label: 'Go and play', to: '/batch1/games' }} />
          ) : null}

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {filteredStories.map((story) => {
              const isDone = story.stars > 0;
              return (
                <button
                  key={story.gameId}
                  type="button"
                  onClick={() => startReading(story)}
                  className={`flex flex-col gap-5 bg-white p-5 text-left ${PRESS}`}
                  style={{ borderRadius: T.radius.md, boxShadow: T.shadow.card }}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span
                        className="flex items-center justify-center shrink-0"
                        style={{ width: 60, height: 60, borderRadius: T.radius.sm, background: T.surface.sunk }}
                      >
                        <Pic emoji={story.icon} size={38} />
                      </span>
                      <div className="min-w-0">
                        <h3 className="font-display font-black text-lg leading-tight" style={{ color: T.ink.strong }}>
                          {story.name}
                        </h3>
                        <span
                          className="inline-block mt-1.5 px-2.5 py-1 font-display font-black text-sm"
                          style={{ borderRadius: 999, background: T.surface.sunk, color: T.ink.muted }}
                        >
                          {story.subject}
                        </span>
                      </div>
                    </div>
                    {isDone && (
                      <span
                        className="flex items-center gap-1 px-2.5 py-1.5 font-display font-black text-sm shrink-0"
                        style={{ borderRadius: 999, background: '#DCF7E3', color: '#1B7F41' }}
                      >
                        <Check size={12} strokeWidth={3} />
                        Read
                      </span>
                    )}
                  </div>

                  <div
                    className="flex justify-between items-center pt-3 font-bold text-sm"
                    style={{ borderTop: `1px solid ${T.surface.line}`, color: T.ink.muted }}
                  >
                    <span>⏱ {`${story.params.minutes ?? 3} min`}</span>
                    <span className="flex items-center gap-1 font-display font-black" style={{ color: theme.accent }}>
                      Read Story
                      <ArrowRight size={14} />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
};

/** The small round chevron buttons that turn a story's page. Local to this
 *  file — it's the same shape as `IconButton` in ui.tsx but needs a disabled
 *  state, which that primitive doesn't have. */
const PageNavButton: React.FC<{
  children: React.ReactNode;
  label: string;
  onClick: () => void;
  disabled?: boolean;
}> = ({ children, label, onClick, disabled = false }) => (
  <button
    type="button"
    onClick={onClick}
    disabled={disabled}
    aria-label={label}
    title={label}
    className={`inline-flex items-center justify-center bg-white ${disabled ? 'opacity-40' : PRESS}`}
    style={{
      width: 44, height: 44,
      borderRadius: T.radius.sm,
      color: T.ink.muted,
      border: `2px solid ${T.surface.line}`,
      boxShadow: disabled ? 'none' : '0 3px 0 rgba(20,90,140,.10)',
    }}
  >
    {children}
  </button>
);
