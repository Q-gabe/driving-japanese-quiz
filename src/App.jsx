import { useEffect, useMemo, useState } from 'react';
import { VOCAB } from './vocab';
import { shuffleArray } from './utils';
import { Header, StatsPanel, Controls, QuizCard, VocabTable } from './components';
import styles from './App.module.css';

const STORAGE_KEY = 'koyama-quiz-progress-v1';

function App() {
  const categories = useMemo(
    () => ['All', ...new Set(VOCAB.map((item) => item.category))],
    []
  );

  const [category, setCategory] = useState('All');
  const [deckMode, setDeckMode] = useState('all');
  const [quizMode, setQuizMode] = useState('jp-to-en');
  const [orderSeed, setOrderSeed] = useState(0);
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [showStats, setShowStats] = useState(false);
  const [progress, setProgress] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  }, [progress]);

  const filteredDeck = useMemo(() => {
    const items = VOCAB.filter((item) => {
      const categoryMatch = category === 'All' || item.category === category;
      if (!categoryMatch) return false;

      const itemProgress = progress[item.jp];
      if (deckMode === 'unknown') return !(itemProgress && itemProgress.correct > 0);
      if (deckMode === 'hard') return itemProgress && itemProgress.wrong > (itemProgress.correct || 0);
      if (deckMode === 'mastered') return itemProgress && itemProgress.correct >= 3 && (itemProgress.wrong || 0) <= itemProgress.correct;
      return true;
    });
    return shuffleArray(items.map((item, idx) => ({ ...item, _id: `${item.jp}-${idx}` })));
  }, [category, deckMode, progress, orderSeed]);

  useEffect(() => {
    setIndex(0);
    setRevealed(false);
  }, [category, deckMode, orderSeed]);

  const current = filteredDeck[index] || null;
  const totalStudied = Object.keys(progress).length;
  const correctTotal = Object.values(progress).reduce((sum, item) => sum + (item.correct || 0), 0);
  const wrongTotal = Object.values(progress).reduce((sum, item) => sum + (item.wrong || 0), 0);

  function handleSelfMark(isCorrect) {
    if (!current) return;
    setRevealed(true);
    setProgress((prev) => ({
      ...prev,
      [current.jp]: {
        correct: (prev[current.jp]?.correct || 0) + (isCorrect ? 1 : 0),
        wrong: (prev[current.jp]?.wrong || 0) + (isCorrect ? 0 : 1),
      },
    }));
  }

  function handleNextCard() {
    if (!current) return;
    setIndex((prev) => (prev + 1) % filteredDeck.length);
    setRevealed(false);
  }

  function handleResetProgress() {
    setProgress({});
  }

  return (
    <div className={styles.page}>
      <div className={styles.shell}>
        <Header
          showStats={showStats}
          onToggleStats={() => setShowStats((s) => !s)}
          onShuffle={() => setOrderSeed((s) => s + 1)}
        />

        <StatsPanel
          show={showStats}
          totalVocab={VOCAB.length}
          filteredCount={filteredDeck.length}
          cardsTouched={totalStudied}
          correctTotal={correctTotal}
          wrongTotal={wrongTotal}
        />

        <Controls
          categories={categories}
          category={category}
          onCategoryChange={setCategory}
          deckMode={deckMode}
          onDeckModeChange={setDeckMode}
          quizMode={quizMode}
          onQuizModeChange={setQuizMode}
        />

        <QuizCard
          current={current}
          index={index}
          totalCards={filteredDeck.length}
          quizMode={quizMode}
          revealed={revealed}
          onToggleReveal={() => setRevealed((r) => !r)}
          onMarkCorrect={() => handleSelfMark(true)}
          onMarkWrong={() => handleSelfMark(false)}
          onNext={handleNextCard}
        />

        <VocabTable
          vocab={VOCAB}
          progress={progress}
          onResetProgress={handleResetProgress}
        />
      </div>
    </div>
  );
}

export default App;
