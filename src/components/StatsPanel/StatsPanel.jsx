import styles from './StatsPanel.module.css';

function Stat({ label, value }) {
  return (
    <div className={styles.card}>
      <div className={styles.value}>{value}</div>
      <div className={styles.label}>{label}</div>
    </div>
  );
}

export default function StatsPanel({ 
  show, 
  totalVocab, 
  filteredCount, 
  cardsTouched, 
  correctTotal, 
  wrongTotal 
}) {
  if (!show) return null;

  return (
    <section className={styles.container}>
      <div className={styles.row}>
        <Stat label="Total vocab" value={totalVocab} />
        <Stat label="Filtered cards" value={filteredCount} />
        <Stat label="Cards touched" value={cardsTouched} />
        <Stat label="Correct marks" value={correctTotal} />
        <Stat label="Wrong marks" value={wrongTotal} />
      </div>
    </section>
  );
}
