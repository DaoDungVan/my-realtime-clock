import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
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
        <CountrySelect selected={selected} onChange={onChange} />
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

function CountrySelect({ selected, onChange }: { selected: string; onChange: (id: string) => void }) {
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState({ top: 0, left: 0, width: 0 });
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const zone = TIMEZONES.find((t) => t.id === selected) ?? TIMEZONES[0];

  useEffect(() => {
    if (!open) return;

    const updatePos = () => {
      const rect = buttonRef.current?.getBoundingClientRect();
      if (rect) {
        setPos({ top: rect.bottom + 10, left: rect.left + rect.width / 2, width: rect.width });
      }
    };
    updatePos();

    const handleClick = (e: MouseEvent) => {
      const target = e.target as Node;
      if (rootRef.current?.contains(target) || listRef.current?.contains(target)) return;
      setOpen(false);
    };
    document.addEventListener("mousedown", handleClick);
    window.addEventListener("scroll", updatePos, true);
    window.addEventListener("resize", updatePos);
    return () => {
      document.removeEventListener("mousedown", handleClick);
      window.removeEventListener("scroll", updatePos, true);
      window.removeEventListener("resize", updatePos);
    };
  }, [open]);

  return (
    <div className={styles.selectRoot} ref={rootRef}>
      <button
        type="button"
        ref={buttonRef}
        className={styles.select}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        {zone.flag} {zone.label}
      </button>
      {open &&
        createPortal(
          <ul
            ref={listRef}
            className={styles.optionList}
            role="listbox"
            style={{ top: pos.top, left: pos.left, minWidth: Math.max(220, pos.width) }}
          >
            {TIMEZONES.map((tz) => (
              <li key={tz.id} role="option" aria-selected={tz.id === selected}>
                <button
                  type="button"
                  className={`${styles.option} ${tz.id === selected ? styles.optionActive : ""}`}
                  onClick={() => {
                    onChange(tz.id);
                    setOpen(false);
                  }}
                >
                  <span className={styles.optionFlag}>{tz.flag}</span>
                  {tz.label}
                </button>
              </li>
            ))}
          </ul>,
          document.body
        )}
    </div>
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
