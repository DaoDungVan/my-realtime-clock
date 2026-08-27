import { TIMEZONES } from "@/lib/timezones";
import { getTimeParts } from "@/lib/formatTime";
import styles from "./WorldClocks.module.css";

type Props = {
  now: Date | null;
  excludeId: string;
};

export function WorldClocks({ now, excludeId }: Props) {
  if (!now) return null;

  const list = TIMEZONES.filter((tz) => tz.id !== excludeId);

  return (
    <div className={styles.grid}>
      {list.map((tz) => {
        const { hours, minutes, seconds } = getTimeParts(now, tz.timeZone);
        return (
          <div key={tz.id} className={styles.miniCard}>
            <span className={styles.flag}>{tz.flag}</span>
            <span className={styles.miniLabel}>{tz.label}</span>
            <span className={styles.miniTime}>
              {hours}:{minutes}:{seconds}
            </span>
          </div>
        );
      })}
    </div>
  );
}
