import { useEffect, useRef, useState } from "react";
import { Newspaper, Mic2, CloudRain, RefreshCw, Timer, EyeOff, Play, Check } from "lucide-react";

const FeaturesSection = () => {
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const animClass = (delay: number) =>
    `transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`;

  return (
    <section id="features" ref={sectionRef} className="relative py-32">
      <div className="absolute inset-0 aurora-bg pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className={`text-center mb-16 ${animClass(0)}`} style={{ transitionDelay: "0ms" }}>
          <span className="inline-block text-xs font-medium text-primary uppercase tracking-[0.2em] px-4 py-1.5 rounded-full border border-primary/30 bg-primary/5">
            Features
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold mt-6">
            Your fully <em className="text-gradient not-italic">customizable</em> sleep environment
          </h2>
          <p className="text-muted-foreground mt-4 text-sm max-w-lg mx-auto">
            Built from the ground up for people who hate doomscrolling but can't sleep without knowing what happened today.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid md:grid-cols-2 gap-4 max-w-5xl mx-auto">
          {/* Card 1 - AI Audio Briefings (large, with audio player mockup) */}
          <div
            className={`glass-card p-8 group hover:border-primary/30 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
            style={{ transitionDelay: "100ms" }}
          >
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
              <Newspaper className="w-5 h-5 text-primary" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2 font-sans">AI-Narrated Audio Briefings</h3>
            <p className="text-sm text-muted-foreground leading-relaxed mb-6">
              Every night, our AI selects and narrates the top stories in your chosen categories in a calm, measured tone — no alarming headlines, no sensationalism. Just the facts, delivered softly.
            </p>

            {/* Audio player mockup */}
            <div className="glass-card p-4 rounded-xl">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] uppercase tracking-widest text-muted-foreground">Now Playing</span>
                <span className="text-[10px] uppercase tracking-widest text-primary">Tonight's Briefing</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center shrink-0 pulse-glow">
                  <Play className="w-4 h-4 text-primary-foreground ml-0.5" />
                </div>
                <div className="flex-1 flex items-end gap-[2px] h-8">
                  {Array.from({ length: 30 }).map((_, i) => (
                    <div
                      key={i}
                      className="flex-1 rounded-full bg-primary/60 waveform-bar"
                      style={{
                        height: `${20 + Math.random() * 80}%`,
                        ["--duration" as string]: `${0.8 + Math.random() * 0.8}s`,
                        ["--delay" as string]: `${i * 0.05}s`,
                      }}
                    />
                  ))}
                </div>
                <span className="text-xs text-muted-foreground shrink-0">4:32 / 8:00</span>
              </div>
            </div>

            {/* Category tags */}
            <div className="flex flex-wrap gap-2 mt-4">
              {[
                { label: "Tech", color: "bg-blue-500/20 text-blue-400" },
                { label: "Fireplace", color: "bg-orange-500/20 text-orange-400" },
                { label: "Ocean", color: "bg-cyan-500/20 text-cyan-400" },
                { label: "White Noise", color: "bg-gray-500/20 text-gray-400" },
                { label: "Forest", color: "bg-green-500/20 text-green-400" },
              ].map((tag) => (
                <span key={tag.label} className={`text-[10px] px-3 py-1 rounded-full ${tag.color} font-medium`}>
                  🔘 {tag.label}
                </span>
              ))}
            </div>
          </div>

          {/* Card 2 - Choose Your Voice */}
          <div
            className={`glass-card p-8 group hover:border-primary/30 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
            style={{ transitionDelay: "200ms" }}
          >
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
              <Mic2 className="w-5 h-5 text-primary" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2 font-sans">Choose Your Voice</h3>
            <p className="text-sm text-muted-foreground leading-relaxed mb-6">
              Multiple calm narrator options. Switch anytime.
            </p>

            {/* Voice selector mockup */}
            <div className="space-y-3">
              {[
                { name: "Sofia", desc: "Warm & soothing", selected: true, color: "bg-purple-500" },
                { name: "James", desc: "Deep & calm", selected: false, color: "bg-blue-500" },
                { name: "Aria", desc: "Soft & gentle", selected: false, color: "bg-amber-500" },
              ].map((voice) => (
                <div
                  key={voice.name}
                  className={`flex items-center gap-3 p-3 rounded-xl transition-all ${
                    voice.selected ? "glass-card border-primary/40" : "hover:bg-secondary/50"
                  }`}
                >
                  <div className={`w-8 h-8 rounded-full ${voice.color} flex items-center justify-center text-xs font-bold text-primary-foreground`}>
                    {voice.name[0]}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground">{voice.name}</p>
                    <p className="text-xs text-muted-foreground">{voice.desc}</p>
                  </div>
                  {voice.selected && (
                    <div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                      <Check className="w-3 h-3 text-primary-foreground" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Row 2 - Three smaller cards */}
          <div className="md:col-span-2 grid sm:grid-cols-3 gap-4">
            {[
              {
                icon: CloudRain,
                title: "Personalized Categories",
                desc: "Pick exactly what you care about. The AI assembles your personal nightly briefing from thousands of daily sources.",
                tags: ["Tech", "World", "Markets", "Culture", "Sports", "Health"],
              },
              {
                icon: Timer,
                title: "Smart Sleep Timer",
                desc: "Audio gently fades out so you never wake to a blaring podcast. Set your timer, close your eyes, and let SnooNews do the rest.",
              },
              {
                icon: EyeOff,
                title: "Zero Doomscrolling",
                desc: "Audio-only by design. No feeds, no infinite scroll, no blue light. Your phone can stay face-down all night.",
              },
            ].map((feat, i) => {
              const Icon = feat.icon;
              return (
                <div
                  key={i}
                  className={`glass-card p-6 group hover:border-primary/30 transition-all duration-700 hover:-translate-y-1 ${
                    visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                  }`}
                  style={{ transitionDelay: `${300 + i * 100}ms` }}
                >
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="text-sm font-semibold text-foreground mb-2 font-sans">{feat.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{feat.desc}</p>
                  {feat.tags && (
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {feat.tags.map((tag) => (
                        <span key={tag} className="text-[10px] px-2 py-0.5 rounded-full bg-primary/10 text-primary font-medium">
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Row 3 - Full width card */}
          <div
            className={`md:col-span-2 glass-card p-6 group hover:border-primary/30 transition-all duration-700 ${
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
            style={{ transitionDelay: "600ms" }}
          >
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                <RefreshCw className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-foreground mb-1 font-sans">Freshly Updated Daily</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Every night's briefing is new. Wake up genuinely caught up — not replaying yesterday's anxiety.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
