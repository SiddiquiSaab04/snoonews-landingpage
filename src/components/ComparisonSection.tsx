import { useEffect, useRef, useState } from "react";
import { Check, X, Minus } from "lucide-react";

const features = [
  "Nightly news briefings",
  "Audio-only, screen-free",
  "Personalized categories",
  "Ambient soundscapes",
  "Sleep timer with audio fade",
  "Calm narrator voices",
  "Daily updated content",
  "Free to start",
];

type CellValue = "yes" | "no" | "partly" | "trial" | "best";

const columns: { name: string; values: CellValue[] }[] = [
  {
    name: "SnooNews",
    values: ["best", "best", "best", "best", "best", "best", "best", "yes"],
  },
  {
    name: "Calm / Headspace",
    values: ["no", "yes", "no", "yes", "yes", "partly", "partly", "no"],
  },
  {
    name: "Morning Brew / Podcasts",
    values: ["partly", "partly", "no", "no", "no", "no", "yes", "yes"],
  },
];

const CellIcon = ({ value }: { value: CellValue }) => {
  switch (value) {
    case "best":
      return (
        <div className="flex flex-col items-center gap-1">
          <Check className="w-4 h-4 text-primary" />
          <span className="text-[9px] uppercase tracking-wider font-bold text-primary bg-primary/15 px-2 py-0.5 rounded-full">Best</span>
        </div>
      );
    case "yes":
      return <Check className="w-4 h-4 text-green-400" />;
    case "no":
      return <X className="w-4 h-4 text-muted-foreground/40" />;
    case "partly":
      return <span className="text-xs font-medium text-amber-400 uppercase">Partly</span>;
    case "trial":
      return <span className="text-xs font-medium text-muted-foreground uppercase">Trial</span>;
  }
};

const ComparisonSection = () => {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="compare" ref={ref} className="relative py-32">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[150px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10 max-w-4xl">
        <div className={`text-center mb-16 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <span className="inline-block text-xs font-medium text-primary uppercase tracking-[0.2em] px-4 py-1.5 rounded-full border border-primary/30 bg-primary/5">
            Compare
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold mt-6">
            Why <em className="text-gradient not-italic">SnooNews</em>?
          </h2>
          <p className="text-muted-foreground mt-4 text-sm max-w-md mx-auto">
            We sit at a unique crossroads: news delivery meets sleep science. No one else does this.
          </p>
        </div>

        {/* Table */}
        <div
          className={`glass-card overflow-hidden transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          style={{ transitionDelay: "200ms" }}
        >
          {/* Header */}
          <div className="grid grid-cols-4 border-b border-border/30">
            <div className="p-4 text-xs uppercase tracking-wider text-muted-foreground font-medium">Feature</div>
            {columns.map((col, i) => (
              <div
                key={col.name}
                className={`p-4 text-xs uppercase tracking-wider font-semibold text-center ${
                  i === 0 ? "text-primary bg-primary/5 border-x border-primary/20" : "text-muted-foreground"
                }`}
              >
                {col.name}
              </div>
            ))}
          </div>

          {/* Rows */}
          {features.map((feat, rowIdx) => (
            <div
              key={feat}
              className={`grid grid-cols-4 border-b border-border/20 last:border-0 transition-all duration-500 ${
                visible ? "opacity-100" : "opacity-0"
              }`}
              style={{ transitionDelay: `${300 + rowIdx * 60}ms` }}
            >
              <div className="p-4 text-sm text-foreground flex items-center">{feat}</div>
              {columns.map((col, colIdx) => (
                <div
                  key={col.name}
                  className={`p-4 flex items-center justify-center ${
                    colIdx === 0 ? "bg-primary/5 border-x border-primary/20" : ""
                  }`}
                >
                  <CellIcon value={col.values[rowIdx]} />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ComparisonSection;
