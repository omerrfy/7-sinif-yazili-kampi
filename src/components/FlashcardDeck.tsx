import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  RotateCw,
  Shuffle,
  Sparkles,
  RefreshCw,
} from 'lucide-react';
import { Flashcard, SubjectData } from '../types/curriculum';
import { useProgress } from '../context/ProgressContext';
import { playClickSound, playFlipSound } from '../utils/sound';

interface FlashcardDeckProps {
  subject: SubjectData;
  initialTopicId?: string;
}

interface EnrichedCard extends Flashcard {
  topicId: string;
  topicTitle: string;
  topicEmoji: string;
}

export const FlashcardDeck: React.FC<FlashcardDeckProps> = ({
  subject,
  initialTopicId,
}) => {
  const { state, markFlashcard } = useProgress();
  const unlockedTopics = useMemo(
    () => subject.topics.filter((t) => !t.locked),
    [subject.topics]
  );

  const safeInitialTopicId = useMemo(() => {
    if (!initialTopicId) return 'all';
    return unlockedTopics.some((t) => t.id === initialTopicId)
      ? initialTopicId
      : 'all';
  }, [initialTopicId, unlockedTopics]);

  const [selectedTopicId, setSelectedTopicId] = useState<string>(safeInitialTopicId);
  const [onlyReview, setOnlyReview] = useState(false);
  const [shuffledOrder, setShuffledOrder] = useState<string[] | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  useEffect(() => {
    setSelectedTopicId(safeInitialTopicId);
    setOnlyReview(false);
    setShuffledOrder(null);
    setCurrentIndex(0);
    setIsFlipped(false);
  }, [subject.id, safeInitialTopicId]);

  const allCards = useMemo<EnrichedCard[]>(() => {
    return unlockedTopics.flatMap((topic) =>
      topic.flashcards.map((card) => ({
        ...card,
        topicId: topic.id,
        topicTitle: topic.title,
        topicEmoji: topic.emoji,
      }))
    );
  }, [unlockedTopics]);

  const filteredCards = useMemo(() => {
    let list = allCards;
    if (selectedTopicId !== 'all') {
      list = list.filter((c) => c.topicId === selectedTopicId);
    }
    if (onlyReview) {
      list = list.filter((c) => state.reviewFlashcards.includes(c.id));
    }
    if (shuffledOrder) {
      const orderMap = new Map(shuffledOrder.map((id, i) => [id, i]));
      return [...list].sort(
        (a, b) => (orderMap.get(a.id) ?? 999) - (orderMap.get(b.id) ?? 999)
      );
    }
    return list;
  }, [allCards, selectedTopicId, onlyReview, shuffledOrder, state.reviewFlashcards]);

  const safeIndex = Math.min(currentIndex, Math.max(0, filteredCards.length - 1));
  const currentCard = filteredCards[safeIndex];

  const masteredInDeck = useMemo(
    () =>
      filteredCards.filter((c) => state.masteredFlashcards.includes(c.id)).length,
    [filteredCards, state.masteredFlashcards]
  );

  const reviewTotalCount = useMemo(
    () =>
      allCards.filter((c) => state.reviewFlashcards.includes(c.id)).length,
    [allCards, state.reviewFlashcards]
  );

  const handleFlip = useCallback(() => {
    playFlipSound(state.soundEnabled);
    setIsFlipped((prev) => !prev);
  }, [state.soundEnabled]);

  const goNext = useCallback(() => {
    if (filteredCards.length === 0) return;
    playClickSound(state.soundEnabled);
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev + 1) % filteredCards.length);
  }, [filteredCards.length, state.soundEnabled]);

  const goPrev = useCallback(() => {
    if (filteredCards.length === 0) return;
    playClickSound(state.soundEnabled);
    setIsFlipped(false);
    setCurrentIndex(
      (prev) => (prev - 1 + filteredCards.length) % filteredCards.length
    );
  }, [filteredCards.length, state.soundEnabled]);

  const handleMark = useCallback(
    (status: 'mastered' | 'review') => {
      if (!currentCard) return;
      markFlashcard(currentCard.id, status);
      setIsFlipped(false);
      if (filteredCards.length > 1) {
        setCurrentIndex((prev) => (prev + 1) % filteredCards.length);
      }
    },
    [currentCard, filteredCards.length, markFlashcard]
  );

  const handleShuffle = () => {
    playClickSound(state.soundEnabled);
    const ids = filteredCards.map((c) => c.id);
    for (let i = ids.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [ids[i], ids[j]] = [ids[j], ids[i]];
    }
    setShuffledOrder(ids);
    setCurrentIndex(0);
    setIsFlipped(false);
  };

  // Keyboard shortcuts: Space flip, Left/Right nav, 1 review, 2 mastered
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (e.code === 'Space' && tag !== 'BUTTON' && tag !== 'A') {
        e.preventDefault();
        handleFlip();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      } else if (e.key === '1') {
        handleMark('review');
      } else if (e.key === '2') {
        handleMark('mastered');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleFlip, goNext, goPrev, handleMark]);

  const deckPct =
    filteredCards.length > 0
      ? Math.round((masteredInDeck / filteredCards.length) * 100)
      : 0;

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      {/* Topic Filter Pills */}
      <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setSelectedTopicId('all');
              setOnlyReview(false);
              setCurrentIndex(0);
              setIsFlipped(false);
            }}
            className={`rounded-xl px-3 py-1.5 text-xs font-extrabold transition ${
              selectedTopicId === 'all' && !onlyReview
                ? `bg-gradient-to-r ${subject.gradient} text-white shadow-sm`
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            Tümü ({allCards.length})
          </button>

          {unlockedTopics.map((topic) => (
            <button
              key={topic.id}
              type="button"
              onClick={() => {
                setSelectedTopicId(topic.id);
                setOnlyReview(false);
                setCurrentIndex(0);
                setIsFlipped(false);
              }}
              className={`rounded-xl px-3 py-1.5 text-xs font-extrabold transition ${
                selectedTopicId === topic.id && !onlyReview
                  ? `bg-gradient-to-r ${subject.gradient} text-white shadow-sm`
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {topic.emoji} {topic.title}
            </button>
          ))}

          {reviewTotalCount > 0 && (
            <button
              type="button"
              onClick={() => {
                setOnlyReview((v) => !v);
                setSelectedTopicId('all');
                setCurrentIndex(0);
                setIsFlipped(false);
              }}
              className={`ml-auto rounded-xl px-3 py-1.5 text-xs font-extrabold transition ${
                onlyReview
                  ? 'bg-amber-500 text-white shadow-sm'
                  : 'border border-amber-300 bg-amber-50 text-amber-800 hover:bg-amber-100 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-300'
              }`}
            >
              ↻ Tekrar Listem ({reviewTotalCount})
            </button>
          )}
        </div>

        {/* Mastery Bar */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs font-extrabold">
          <span className="text-slate-600 dark:text-slate-300">
            Kart Hakimiyeti: {masteredInDeck} / {filteredCards.length} kart biliniyor
          </span>
          <div className="flex items-center gap-2">
            <span className="text-emerald-600 dark:text-emerald-400">%{deckPct}</span>
            <button
              type="button"
              onClick={handleShuffle}
              className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              <Shuffle className="h-3.5 w-3.5" />
              <span>Karıştır</span>
            </button>
          </div>
        </div>
        <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
          <div
            className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-teal-500 transition-all duration-500"
            style={{ width: `${Math.max(deckPct, 2)}%` }}
          />
        </div>

        {filteredCards.length > 0 && masteredInDeck === filteredCards.length && (
          <div className="mt-3 flex items-center justify-between gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs font-extrabold text-emerald-800 dark:border-emerald-800/70 dark:bg-emerald-950/40 dark:text-emerald-200">
            <span>🏆 Tebrikler! Bu destedeki tüm akıl kartlarını öğrendin!</span>
            <button
              type="button"
              onClick={handleShuffle}
              className="rounded-lg bg-emerald-600 px-2.5 py-1 text-white hover:bg-emerald-700"
            >
              Karıştırıp Tekrar Et
            </button>
          </div>
        )}
      </div>

      {/* Empty state if review list is empty */}
      {!currentCard ? (
        <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center dark:border-slate-800 dark:bg-slate-900">
          <div className="text-4xl">🎉</div>
          <h3 className="font-display mt-3 text-xl font-bold text-slate-900 dark:text-white">
            Harika! Tekrar edilecek kart kalmadı.
          </h3>
          <button
            type="button"
            onClick={() => {
              setOnlyReview(false);
              setSelectedTopicId('all');
            }}
            className="btn-tactile mt-4 inline-flex items-center gap-2 rounded-2xl bg-indigo-600 px-5 py-2.5 text-sm font-extrabold text-white"
          >
            <RefreshCw className="h-4 w-4" /> Tüm Kartlara Dön
          </button>
        </div>
      ) : (
        <>
          {/* 3D Flip Card Stage */}
          <div className="perspective-1200">
            <div
              role="button"
              tabIndex={0}
              onClick={handleFlip}
              onKeyDown={(e) => {
                if (e.key === ' ' || e.key === 'Enter') {
                  e.preventDefault();
                  handleFlip();
                }
              }}
              aria-label="Akıl kartını çevir"
              className={`transform-style-3d relative min-h-[290px] w-full cursor-pointer transition-transform duration-500 sm:min-h-[330px] ${
                isFlipped ? 'rotate-y-180' : ''
              }`}
            >
              {/* FRONT FACE */}
              <div className="backface-hidden absolute inset-0 flex flex-col justify-between rounded-3xl border-2 border-slate-200 bg-white p-6 shadow-lg sm:p-8 dark:border-slate-700 dark:bg-slate-900">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-extrabold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                    <span>{currentCard.topicEmoji}</span>
                    <span>{currentCard.tag ?? currentCard.topicTitle}</span>
                  </span>
                  <div className="flex items-center gap-2">
                    {state.masteredFlashcards.includes(currentCard.id) && (
                      <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-extrabold text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300">
                        ✓ Biliyorum
                      </span>
                    )}
                    {state.reviewFlashcards.includes(currentCard.id) && (
                      <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-extrabold text-amber-800 dark:bg-amber-950/70 dark:text-amber-300">
                        ↻ Tekrar
                      </span>
                    )}
                    <span className="font-mono text-xs font-extrabold text-slate-400">
                      {safeIndex + 1} / {filteredCards.length}
                    </span>
                  </div>
                </div>

                <div className="my-auto py-4 text-center">
                  <div className="mb-2 text-[11px] font-extrabold tracking-widest text-indigo-500 uppercase dark:text-indigo-400">
                    SORU / KAVRAM
                  </div>
                  <p className="font-display text-xl leading-snug font-bold text-slate-900 sm:text-2xl dark:text-white">
                    {currentCard.front}
                  </p>
                </div>

                <div className="flex items-center justify-center gap-1.5 text-xs font-bold text-slate-400 dark:text-slate-500">
                  <RotateCw className="h-3.5 w-3.5" />
                  <span>Cevabı görmek için karta tıkla veya Boşluk tuşuna bas</span>
                </div>
              </div>

              {/* BACK FACE */}
              <div
                className={`backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between rounded-3xl border-2 border-indigo-300 bg-gradient-to-br ${subject.gradient} p-6 text-white shadow-xl sm:p-8 dark:border-indigo-500`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-extrabold backdrop-blur-sm">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>CEVAP / AÇIKLAMA</span>
                  </span>
                  <span className="font-mono text-xs font-extrabold text-white/80">
                    {safeIndex + 1} / {filteredCards.length}
                  </span>
                </div>

                <div className="my-auto py-4 text-center">
                  <p className="text-lg leading-relaxed font-extrabold whitespace-pre-line sm:text-xl">
                    {currentCard.back}
                  </p>
                </div>

                <div className="text-center text-xs font-bold text-white/80">
                  Bunu aklında tuttun mu? Aşağıdan işaretle!
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Önceki kart"
              className="flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-700 shadow-xs transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div className="flex flex-1 flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => handleMark('review')}
                className="btn-tactile inline-flex flex-1 items-center justify-center gap-2 rounded-2xl border-2 border-amber-300 bg-amber-100 px-5 py-3 text-sm font-extrabold text-amber-900 hover:bg-amber-200 sm:flex-initial dark:border-amber-700 dark:bg-amber-950/60 dark:text-amber-200"
              >
                <RotateCw className="h-4 w-4" />
                <span>Tekrar Et ↻</span>
              </button>

              <button
                type="button"
                onClick={handleFlip}
                className="btn-tactile inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-5 py-3 text-sm font-extrabold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                <span>Kartı Çevir</span>
              </button>

              <button
                type="button"
                onClick={() => handleMark('mastered')}
                className="btn-tactile inline-flex flex-1 items-center justify-center gap-2 rounded-2xl bg-emerald-500 px-5 py-3 text-sm font-extrabold text-white hover:bg-emerald-600 sm:flex-initial"
              >
                <Check className="h-4 w-4" />
                <span>Biliyorum ✓ (+8 XP)</span>
              </button>
            </div>

            <button
              type="button"
              onClick={goNext}
              aria-label="Sonraki kart"
              className="flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-700 shadow-xs transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          {/* Keyboard hint */}
          <p className="hidden text-center text-xs font-semibold text-slate-400 sm:block dark:text-slate-500">
            Klavye Kısayolları: <kbd className="rounded bg-slate-200 px-1.5 py-0.5 font-mono text-slate-700 dark:bg-slate-800 dark:text-slate-300">Boşluk</kbd> Çevir •{' '}
            <kbd className="rounded bg-slate-200 px-1.5 py-0.5 font-mono text-slate-700 dark:bg-slate-800 dark:text-slate-300">←</kbd>{' '}
            <kbd className="rounded bg-slate-200 px-1.5 py-0.5 font-mono text-slate-700 dark:bg-slate-800 dark:text-slate-300">→</kbd> Geç •{' '}
            <kbd className="rounded bg-slate-200 px-1.5 py-0.5 font-mono text-slate-700 dark:bg-slate-800 dark:text-slate-300">1</kbd> Tekrar Et •{' '}
            <kbd className="rounded bg-slate-200 px-1.5 py-0.5 font-mono text-slate-700 dark:bg-slate-800 dark:text-slate-300">2</kbd> Biliyorum
          </p>
        </>
      )}
    </div>
  );
};
