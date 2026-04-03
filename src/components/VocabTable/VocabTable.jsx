import styles from './VocabTable.module.css';
import shared from '../../styles/shared.module.css';
import { buildRuby } from '../../utils';

export default function VocabTable({ vocab, progress, onResetProgress }) {
  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <div>
          <h2 className={styles.title}>Full vocabulary list</h2>
          <p className={styles.subtitle}>Use this to browse or sanity-check before lessons.</p>
        </div>
        <button className={shared.secondaryButton} onClick={onResetProgress}>
          Reset progress
        </button>
      </div>
      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th className={styles.th}>Japanese</th>
              <th className={styles.th}>Meaning</th>
              <th className={styles.th}>Category</th>
              <th className={styles.th}>Progress</th>
            </tr>
          </thead>
          <tbody>
            {vocab.map((item, idx) => {
              const p = progress[item.jp] || { correct: 0, wrong: 0 };
              return (
                <tr key={`${item.jp}-${item.category}-${idx}`}>
                  <td className={styles.tdJapanese}>
                    <span dangerouslySetInnerHTML={buildRuby(item.jp, item.kana)} />
                  </td>
                  <td className={styles.td}>{item.en.join(' / ')}</td>
                  <td className={styles.td}>{item.category}</td>
                  <td className={styles.td}>
                    <span className={styles.progressCorrect}>{p.correct}</span>
                    <span className={styles.progressDivider}>/</span>
                    <span className={styles.progressWrong}>{p.wrong}</span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
