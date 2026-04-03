import styles from './Header.module.css';
import shared from '../../styles/shared.module.css';

export default function Header({ showStats, onToggleStats, onShuffle }) {
  return (
    <header className={styles.header}>
      <div>
        <div className={styles.eyebrow}>Japan Driving-school Japanese</div>
        <h1 className={styles.title}>Driving vocab quiz with furigana</h1>
      </div>
      <div className={styles.headerButtons}>
        <button className={shared.secondaryButton} onClick={onToggleStats}>
          {showStats ? 'Hide stats' : 'Show stats'}
        </button>
        <button className={shared.secondaryButton} onClick={onShuffle}>
          Shuffle deck
        </button>
      </div>
    </header>
  );
}
