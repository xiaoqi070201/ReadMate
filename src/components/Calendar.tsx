import { useMemo, useState } from 'react';
import { calcStreak, dayKey } from '../lib/text';

interface Props {
  checkins: string[];
}

const WEEKDAYS = ['日', '一', '二', '三', '四', '五', '六'];

export default function Calendar({ checkins }: Props) {
  const [offset, setOffset] = useState(0);
  const set = useMemo(() => new Set(checkins), [checkins]);
  const streak = useMemo(() => calcStreak(checkins), [checkins]);

  const base = new Date();
  const cursor = new Date(base.getFullYear(), base.getMonth() + offset, 1);
  const year = cursor.getFullYear();
  const month = cursor.getMonth();
  const firstWeekday = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const cells: (number | null)[] = [
    ...Array.from({ length: firstWeekday }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];
  while (cells.length % 7 !== 0) cells.push(null);

  const monthCheckins = cells.filter(
    (day): day is number => day !== null && set.has(dayKey(new Date(year, month, day))),
  ).length;

  const todayKey = dayKey();

  return (
    <section className="page">
      <div className="page-head">
        <div>
          <h2>阅读打卡</h2>
          <p className="page-sub">每次阅读进度超过 3% 自动打一次卡。连续打卡会累计成连续天数。</p>
        </div>
      </div>

      <div className="stat-row">
        <div className="stat-card">
          <span className="stat-num">{streak}</span>
          <span className="stat-label">连续天数</span>
        </div>
        <div className="stat-card">
          <span className="stat-num">{checkins.length}</span>
          <span className="stat-label">累计打卡</span>
        </div>
        <div className="stat-card">
          <span className="stat-num">{monthCheckins}</span>
          <span className="stat-label">本月打卡</span>
        </div>
      </div>

      <div className="calendar">
        <div className="cal-head">
          <button className="icon-btn" onClick={() => setOffset((v) => v - 1)}>
            ‹
          </button>
          <strong>
            {year} 年 {month + 1} 月
          </strong>
          <button className="icon-btn" onClick={() => setOffset((v) => Math.min(v + 1, 0))} disabled={offset >= 0}>
            ›
          </button>
        </div>
        <div className="cal-week">
          {WEEKDAYS.map((day) => (
            <span key={day}>{day}</span>
          ))}
        </div>
        <div className="cal-grid">
          {cells.map((day, index) => {
            if (day === null) return <span key={`empty-${index}`} className="cal-empty" />;
            const key = dayKey(new Date(year, month, day));
            const checked = set.has(key);
            const isToday = key === todayKey;
            return (
              <span
                key={key}
                className={`cal-day ${checked ? 'checked' : ''} ${isToday ? 'today' : ''}`}
                title={checked ? `${key} 已打卡` : key}
              >
                {day}
              </span>
            );
          })}
        </div>
      </div>
    </section>
  );
}
