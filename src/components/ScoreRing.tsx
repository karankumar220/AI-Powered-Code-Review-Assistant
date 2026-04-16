interface Props {
  score: number;
  size?: number;
}

export const ScoreRing = ({ score, size = 140 }: Props) => {
  const radius = (size - 14) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;
  const color =
    score >= 80 ? "hsl(var(--severity-low))" :
    score >= 60 ? "hsl(var(--severity-medium))" :
    score >= 40 ? "hsl(var(--severity-high))" : "hsl(var(--severity-critical))";

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={radius} stroke="hsl(var(--muted))" strokeWidth="10" fill="none" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={color}
          strokeWidth="10"
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ transition: "stroke-dashoffset 0.8s ease-out" }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-display text-4xl font-semibold text-foreground">{score}</span>
        <span className="text-xs text-muted-foreground tracking-wide uppercase">Quality</span>
      </div>
    </div>
  );
};
