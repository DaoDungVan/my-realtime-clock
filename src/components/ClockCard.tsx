import { TIMEZONES } from "@/lib/timezones";
import { getTimeParts, getDateLabel } from "@/lib/formatTime";
import { FlipDigits } from "./FlipDigits";
import styles from "./ClockCard.module.css";

type Props = {
  now: Date | null;
  selected: string;
  onChange: (id: string) => void;
};

export function ClockCard({ now, selected, onChange }: Props) {
  const zone = TIMEZONES.find((t) => t.id === selected) ?? TIMEZONES[0];

  return (
    <section className={styles.card}>
      <div className={styles.header}>
        <span>Thời gian ở</span>
        <select
          value={selected}
          onChange={(e) => onChange(e.target.value)}
          className={styles.select}
          aria-label="Chọn quốc gia"
        >
          {TIMEZONES.map((tz) => (
            <option key={tz.id} value={tz.id}>
              {tz.flag} {tz.label}
            </option>
          ))}
        </select>
        <span>hiện tại</span>
      </div>

      {now ? (
        <ClockFace now={now} timeZone={zone.timeZone} />
      ) : (
        <div className={styles.loading}>Đang đồng bộ giờ…</div>
      )}
    </section>
  );
}

function ClockFace({ now, timeZone }: { now: Date; timeZone: string }) {
  const { hours, minutes, seconds } = getTimeParts(now, timeZone);
  const timeString = `${hours}:${minutes}:${seconds}`;
  const dateLabel = getDateLabel(now, timeZone);
  const secondsProgress = (parseInt(seconds, 10) / 59) * 100;

  return (
    <div className={styles.faceWrap}>
      <div className={styles.time}>
        <FlipDigits value={timeString} />
      </div>
      <p className={styles.date}>{dateLabel}</p>
      <div className={styles.barTrack}>
        <div className={styles.barFill} style={{ width: `${secondsProgress}%` }} />
      </div>
    </div>
  );
}
