import { useState } from "react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Loader2, Sparkles, Code2 } from "lucide-react";
import { ReviewResults, type Review } from "@/components/ReviewResults";

const SAMPLE: Record<string, string> = {
  javascript: `function getUser(id) {
  const users = JSON.parse(localStorage.getItem('users'));
  for (var i = 0; i <= users.length; i++) {
    if (users[i].id == id) {
      return users[i];
    }
  }
}`,
  python: `def divide(a, b):
    result = a / b
    return result

def get_users():
    import sqlite3
    conn = sqlite3.connect('app.db')
    name = input("name: ")
    conn.execute("SELECT * FROM users WHERE name = '" + name + "'")
    return conn.fetchall()`,
};

const Index = () => {
  const [language, setLanguage] = useState<"javascript" | "python">("javascript");
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [review, setReview] = useState<Review | null>(null);

  const handleReview = async () => {
    if (!code.trim()) {
      toast.error("Please paste some code first");
      return;
    }
    setLoading(true);
    setReview(null);
    try {
      const res = await fetch("/api/review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code, language }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Review failed");
      setReview(data.review);
      toast.success("Review complete");
    } catch (e: any) {
      toast.error(e.message ?? "Review failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border">
        <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-foreground text-background flex items-center justify-center">
              <Code2 className="w-4 h-4" />
            </div>
            <span className="font-display text-xl font-semibold">Code Companion</span>
          </div>
          <span className="text-xs text-muted-foreground hidden sm:block">AI-powered code review</span>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-16 pb-10 text-center">
        <h1 className="font-display text-5xl md:text-6xl font-semibold tracking-tight mb-4 text-foreground">
          Code reviews,<br />
          <span className="italic text-accent">refined.</span>
        </h1>
        <p className="text-lg text-muted-foreground max-w-xl mx-auto">
          Paste JavaScript or Python and get instant bug detection, quality scoring, and concrete improvement suggestions.
        </p>
      </section>

      {/* Input */}
      <section className="max-w-5xl mx-auto px-6 pb-12">
        <div className="rounded-2xl border border-border bg-card shadow-soft overflow-hidden">
          <div className="flex items-center justify-between border-b border-border px-5 py-3">
            <div className="flex gap-1">
              {(["javascript", "python"] as const).map((l) => (
                <button
                  key={l}
                  onClick={() => setLanguage(l)}
                  className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                    language === l
                      ? "bg-foreground text-background"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {l === "javascript" ? "JavaScript" : "Python"}
                </button>
              ))}
            </div>
            <button
              onClick={() => setCode(SAMPLE[language])}
              className="text-xs text-muted-foreground hover:text-accent transition-colors"
            >
              Load sample
            </button>
          </div>
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder={`Paste your ${language} code here…`}
            spellCheck={false}
            className="w-full min-h-[280px] p-5 font-mono text-sm bg-transparent resize-y outline-none placeholder:text-muted-foreground/60"
          />
          <div className="flex items-center justify-between border-t border-border px-5 py-3 bg-muted/30">
            <span className="text-xs text-muted-foreground">{code.length} characters</span>
            <Button
              onClick={handleReview}
              disabled={loading || !code.trim()}
              className="bg-accent text-accent-foreground hover:bg-accent/90"
            >
              {loading ? (
                <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Analyzing…</>
              ) : (
                <><Sparkles className="w-4 h-4 mr-2" /> Review code</>
              )}
            </Button>
          </div>
        </div>
      </section>

      {/* Results */}
      {review && (
        <section className="max-w-5xl mx-auto px-6 pb-20">
          <ReviewResults review={review} />
        </section>
      )}

      <footer className="border-t border-border py-8 text-center text-sm text-muted-foreground">
        Code Companion · Stateless · Your code is never stored
      </footer>
    </div>
  );
};

export default Index;
