import { ScoreRing } from "./ScoreRing";
import { AlertCircle, CheckCircle2, Lightbulb, TrendingUp } from "lucide-react";

export interface Review {
  overall_score: number;
  summary: string;
  bugs: Array<{ severity: string; line: string; title: string; description: string; fix: string }>;
  improvements: Array<{ title: string; description: string }>;
  best_practices: string[];
  metrics: { readability: number; maintainability: number; security: number; performance: number };
}

const sevColor: Record<string, string> = {
  critical: "bg-severity-critical/10 text-severity-critical border-severity-critical/30",
  high: "bg-severity-high/10 text-severity-high border-severity-high/30",
  medium: "bg-severity-medium/10 text-severity-medium border-severity-medium/30",
  low: "bg-severity-low/10 text-severity-low border-severity-low/30",
};

const MetricBar = ({ label, value }: { label: string; value: number }) => (
  <div className="space-y-1.5">
    <div className="flex justify-between text-sm">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-medium text-foreground">{value}</span>
    </div>
    <div className="h-1.5 rounded-full bg-muted overflow-hidden">
      <div
        className="h-full bg-accent rounded-full transition-all duration-700"
        style={{ width: `${value}%` }}
      />
    </div>
  </div>
);

export const ReviewResults = ({ review }: { review: Review }) => {
  return (
    <div className="space-y-6 animate-fade-up">
      {/* Header card */}
      <div className="rounded-2xl border border-border bg-card p-8 shadow-soft">
        <div className="flex flex-col md:flex-row gap-8 items-start md:items-center">
          <ScoreRing score={review.overall_score} />
          <div className="flex-1 space-y-4">
            <div>
              <h2 className="font-display text-2xl text-foreground mb-2">Summary</h2>
              <p className="text-muted-foreground leading-relaxed">{review.summary}</p>
            </div>
            <div className="grid grid-cols-2 gap-x-6 gap-y-3 max-w-md">
              <MetricBar label="Readability" value={review.metrics.readability} />
              <MetricBar label="Maintainability" value={review.metrics.maintainability} />
              <MetricBar label="Security" value={review.metrics.security} />
              <MetricBar label="Performance" value={review.metrics.performance} />
            </div>
          </div>
        </div>
      </div>

      {/* Bugs */}
      <section className="rounded-2xl border border-border bg-card p-8 shadow-soft">
        <div className="flex items-center gap-2 mb-5">
          <AlertCircle className="w-5 h-5 text-severity-high" />
          <h3 className="font-display text-xl">Bugs & Issues</h3>
          <span className="ml-auto text-sm text-muted-foreground">{review.bugs.length} found</span>
        </div>
        {review.bugs.length === 0 ? (
          <p className="text-muted-foreground italic">No bugs detected. Nice work.</p>
        ) : (
          <div className="space-y-4">
            {review.bugs.map((b, i) => (
              <div key={i} className="border border-border rounded-xl p-5 hover:border-accent/40 transition-colors">
                <div className="flex items-start gap-3 mb-2">
                  <span className={`text-xs uppercase tracking-wider px-2 py-1 rounded-md border font-medium ${sevColor[b.severity] ?? sevColor.medium}`}>
                    {b.severity}
                  </span>
                  <span className="text-xs text-muted-foreground font-mono mt-1">Line {b.line}</span>
                </div>
                <h4 className="font-display text-lg text-foreground mb-1">{b.title}</h4>
                <p className="text-muted-foreground mb-3">{b.description}</p>
                <div className="bg-muted/60 rounded-lg p-3 border-l-2 border-accent">
                  <p className="text-xs uppercase tracking-wider text-muted-foreground mb-1">Suggested fix</p>
                  <p className="text-sm text-foreground">{b.fix}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Improvements */}
      {review.improvements.length > 0 && (
        <section className="rounded-2xl border border-border bg-card p-8 shadow-soft">
          <div className="flex items-center gap-2 mb-5">
            <Lightbulb className="w-5 h-5 text-severity-medium" />
            <h3 className="font-display text-xl">Improvements</h3>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {review.improvements.map((imp, i) => (
              <div key={i} className="border border-border rounded-xl p-4">
                <h4 className="font-medium text-foreground mb-1 flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-accent" />
                  {imp.title}
                </h4>
                <p className="text-sm text-muted-foreground">{imp.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Best practices */}
      {review.best_practices.length > 0 && (
        <section className="rounded-2xl border border-border bg-card p-8 shadow-soft">
          <div className="flex items-center gap-2 mb-5">
            <CheckCircle2 className="w-5 h-5 text-severity-low" />
            <h3 className="font-display text-xl">What's Good</h3>
          </div>
          <ul className="space-y-2">
            {review.best_practices.map((p, i) => (
              <li key={i} className="flex items-start gap-2 text-muted-foreground">
                <CheckCircle2 className="w-4 h-4 text-severity-low mt-0.5 flex-shrink-0" />
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
};
