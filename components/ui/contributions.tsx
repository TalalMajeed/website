import type { ContributionDay } from "@/lib/github";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const DAY_MS = 24 * 60 * 60 * 1000;

function parse(date: string) {
  return new Date(`${date}T00:00:00Z`);
}

// Week columns (Sunday first), the same layout as GitHub's own calendar.
export function ContributionGraph({ days }: { days: ContributionDay[] }) {
  const first = parse(days[0].date);
  const gridStart = new Date(first.getTime() - first.getUTCDay() * DAY_MS);
  const byDate = new Map(days.map((day) => [day.date, day.level]));
  const weekCount = Math.ceil(
    (parse(days[days.length - 1].date).getTime() - gridStart.getTime() + DAY_MS) / (7 * DAY_MS),
  );

  const weeks = Array.from({ length: weekCount }, (_, week) =>
    Array.from({ length: 7 }, (_, day) => {
      const date = new Date(gridStart.getTime() + (week * 7 + day) * DAY_MS);
      const key = date.toISOString().slice(0, 10);
      return { key, level: byDate.get(key), week, day };
    }),
  );

  const months: { label: string; week: number }[] = [];
  weeks.forEach((cells, week) => {
    const firstOfMonth = cells.find((cell) => cell.level !== undefined && cell.key.endsWith("-01"));
    if (firstOfMonth) months.push({ label: MONTHS[Number(firstOfMonth.key.slice(5, 7)) - 1], week });
  });

  return (
    <>
      <div className="contrib-months" style={{ gridTemplateColumns: `56px repeat(${weekCount}, 14px)` }}>
        <div className="contrib-month-spacer" />
        {months.map(({ label, week }) => (
          <span className="contrib-month" key={`${label}-${week}`} style={{ gridColumn: `${week + 2} / span 4` }}>
            {label}
          </span>
        ))}
      </div>
      <div className="contrib-body">
        <div className="contrib-weekdays">
          {["", "Mon", "", "Wed", "", "Fri", ""].map((label, index) => (
            <span key={index}>{label}</span>
          ))}
        </div>
        <div className="contrib-weeks" style={{ gridTemplateColumns: `repeat(${weekCount}, 14px)` }}>
          {weeks.map((cells, week) => (
            <div className="contrib-col" key={week}>
              {cells.map(({ key, level, day }) =>
                level === undefined ? (
                  <div className="contrib-cell contrib-cell-empty" key={key} />
                ) : (
                  <div
                    className={`contrib-cell level-${level}`}
                    key={key}
                    title={key}
                    style={{ transitionDelay: `${week * 18 + day * 4}ms` }}
                  />
                ),
              )}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
