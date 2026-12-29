import { hoursLines } from "@/data/site";

export function HoursList({ className }: { className?: string }) {
  return (
    <span className={className}>
      {hoursLines.map((line) => (
        <span key={line} className="hours-list__line">{line}</span>
      ))}
    </span>
  );
}
