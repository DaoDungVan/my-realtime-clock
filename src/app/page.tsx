"use client";

import { useState } from "react";
import { useClock } from "@/lib/useClock";
import { TIMEZONES } from "@/lib/timezones";
import { Background } from "@/components/Background";
import { ThemeToggle } from "@/components/ThemeToggle";
import { ClockCard } from "@/components/ClockCard";
import { WorldClocks } from "@/components/WorldClocks";
import styles from "./page.module.css";

export default function Home() {
  const now = useClock();
  const [selected, setSelected] = useState(TIMEZONES[0].id);

  return (
    <main className={styles.main}>
      <Background />
      <ThemeToggle />
      <div className={styles.content}>
        <h1 className={styles.title}>Đồng hồ thời gian thực</h1>
        <ClockCard now={now} selected={selected} onChange={setSelected} />
        <WorldClocks now={now} excludeId={selected} />
        <footer className={styles.footer}>
          Cập nhật theo thời gian thực · Múi giờ chuẩn IANA
        </footer>
      </div>
    </main>
  );
}
