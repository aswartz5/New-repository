export default function QuizProgress({
  current,
  total,
  category,
}: {
  current: number;
  total: number;
  category: string;
}) {
  const percent = Math.round((current / total) * 100);

  return (
    <div className="mb-6">
      <div className="flex items-center justify-between text-xs">
        <span className="font-semibold uppercase tracking-wider text-primary">{category}</span>
        <span className="text-muted-foreground">
          Question {current + 1} of {total}
        </span>
      </div>
      <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-border">
        <div
          className="h-full rounded-full bg-primary transition-[width] duration-300 ease-out"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
