import styles from './QuizCard.module.css';
import shared from '../../styles/shared.module.css';
import { buildRuby } from '../../utils';

export default function QuizCard({
  current,
  index,
  totalCards,
  quizMode,
  revealed,
  onToggleReveal,
  onMarkCorrect,
  onMarkWrong,
  onNext,
}) {
  if (!current) {
    return (
      <section className={styles.emptyState}>
        <h2>No cards match this filter</h2>
        <p>Try switching back to "All cards" or clearing the search box.</p>
      </section>
    );
  }

  return (
    <section className={styles.wrap}>
      <div className={styles.meta}>
        <span>{current.category}</span>
        <span>Card {index + 1} / {totalCards}</span>
      </div>

      <div className={styles.card}>
        {quizMode === 'jp-to-en' ? (
          <>
            <div className={styles.promptLabel}>Japanese</div>
            <div 
              className={styles.jpText} 
              dangerouslySetInnerHTML={buildRuby(current.jp, current.kana)} 
            />
            <div className={styles.helper}>Say the English meaning, then reveal to check.</div>
          </>
        ) : (
          <>
            <div className={styles.promptLabel}>English</div>
            <div className={styles.enText}>{current.en.join(' / ')}</div>
            <div className={styles.helper}>Say the Japanese word, then reveal to check.</div>
          </>
        )}

        {revealed && (
          <div className={styles.revealBox}>
            {quizMode === 'jp-to-en' ? (
              <>
                <div className={styles.answerTitle}>Accepted meanings</div>
                <div className={styles.answerText}>{current.en.join(' / ')}</div>
              </>
            ) : (
              <>
                <div className={styles.answerTitle}>Japanese</div>
                <div 
                  className={styles.answerTextJp} 
                  dangerouslySetInnerHTML={buildRuby(current.jp, current.kana)} 
                />
              </>
            )}
          </div>
        )}

        <div className={styles.buttonRowCenter}>
          <button className={shared.primaryButton} onClick={onToggleReveal}>
            {revealed ? 'Hide answer' : 'Show answer'}
          </button>
        </div>

        <div className={styles.buttonRow}>
          <button className={shared.goodButton} onClick={onMarkCorrect}>
            I know this
          </button>
          <button className={shared.badButton} onClick={onMarkWrong}>
            I don't know this
          </button>
          <button className={shared.secondaryButton} onClick={onNext}>
            Next card
          </button>
        </div>
      </div>
    </section>
  );
}
