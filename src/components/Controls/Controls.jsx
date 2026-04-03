import styles from './Controls.module.css';

export default function Controls({
  categories,
  category,
  onCategoryChange,
  deckMode,
  onDeckModeChange,
  quizMode,
  onQuizModeChange,
}) {
  return (
    <section className={styles.grid}>
      <div className={styles.card}>
        <label className={styles.label}>Category</label>
        <select 
          value={category} 
          onChange={(e) => onCategoryChange(e.target.value)} 
          className={styles.select}
        >
          {categories.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </div>

      <div className={styles.card}>
        <label className={styles.label}>Deck</label>
        <select 
          value={deckMode} 
          onChange={(e) => onDeckModeChange(e.target.value)} 
          className={styles.select}
        >
          <option value="all">All cards</option>
          <option value="unknown">Only unknown</option>
          <option value="hard">Only hard cards</option>
          <option value="mastered">Only mostly mastered</option>
        </select>
      </div>

      <div className={styles.card}>
        <label className={styles.label}>Quiz Mode</label>
        <select 
          value={quizMode} 
          onChange={(e) => onQuizModeChange(e.target.value)} 
          className={styles.select}
        >
          <option value="jp-to-en">Japanese → English</option>
          <option value="en-to-jp">English → Japanese</option>
        </select>
      </div>
    </section>
  );
}
