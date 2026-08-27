import styles from "./Background.module.css";

const STAR_COUNT = 40;
const STARS = Array.from({ length: STAR_COUNT }, (_, i) => ({
  left: (i * 37) % 100,
  top: (i * 53) % 100,
  delay: (i % 10) * 0.4,
  size: 1 + (i % 3),
}));

export function Background() {
  return (
    <div className={styles.bg} aria-hidden>
      <div className={`${styles.blob} ${styles.blobA}`} />
      <div className={`${styles.blob} ${styles.blobB}`} />
      <div className={`${styles.blob} ${styles.blobC}`} />
      <div className={styles.stars}>
        {STARS.map((star, i) => (
          <span
            key={i}
            className={styles.star}
            style={{
              left: `${star.left}%`,
              top: `${star.top}%`,
              width: star.size,
              height: star.size,
              animationDelay: `${star.delay}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
