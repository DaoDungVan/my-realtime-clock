import styles from "./FlipDigits.module.css";

export function FlipDigits({ value }: { value: string }) {
  return (
    <div className={styles.wrap}>
      {value.split("").map((char, i) =>
        char === ":" ? (
          <span key={i} className={styles.colon}>
            :
          </span>
        ) : (
          <span key={`${i}-${char}`} className={styles.digit}>
            {char}
          </span>
        )
      )}
    </div>
  );
}
