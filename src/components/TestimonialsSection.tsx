import { useEffect, useRef, useState } from "react";
import { Star } from "lucide-react";

const row1 = [
  { name: "Nadia A.", text: "I feel like I've finally stopped being behind on the news without the anxiety of Twitter at midnight.", color: "bg-red-500" },
  { name: "Priya R.", text: "I used to doom-scroll for an hour before bed. Now I hit play and I'm asleep before the first segment ends.", color: "bg-purple-500" },
  { name: "Jon R.", text: "The sleep timer feature is genius. I have no idea how it ends — I just wake up actually knowing what happened yesterday.", color: "bg-green-500" },
  { name: "Sarah M.", text: "Tried every sleep app. This is the only one that combines something I actually need — news — with something I actually do — sleep.", color: "bg-blue-500" },
  { name: "James L.", text: "Marcus's voice could put a caffeinated raccoon to sleep. Absolute game changer.", color: "bg-yellow-500" },
];

const row2 = [
  { name: "Tom K.", text: "This is exactly what bedtime should be — calm, informed, and effortless.", color: "bg-teal-500" },
  { name: "Oscar F.", text: "This is what podcasts should have been. Calm, useful, timed. Perfect.", color: "bg-orange-500" },
  { name: "Chloe B.", text: "My morning routine is faster because I already know the top stories. It's like cheating at being informed.", color: "bg-cyan-500" },
  { name: "David H.", text: "Honestly shocked by the voice quality. Aria sounds like a real BBC presenter — not a robot.", color: "bg-pink-500" },
  { name: "Maria L.", text: "As a busy founder, I need to stay informed but my sleep was suffering. SnooNews solved both problems at once.", color: "bg-indigo-500" },
];

const stats = [
  { value: "12k", label: "WAITLIST" },
  { value: "94%", label: "SLEEP THROUGH" },
  { value: "4.9★", label: "BETA RATING" },
  { value: "3min", label: "AVG SLEEP ONSET" },
];

const TestimonialCard = ({ t }: { t: typeof row1[0] }) => (
  <div className="glass-card p-6 min-w-[280px] max-w-[280px] shrink-0 hover:border-primary/30 transition-all duration-300">
    <div className="flex gap-0.5 mb-3">
      {Array.from({ length: 5 }).map((_, j) => (
        <Star key={j} className="w-3.5 h-3.5 fill-primary text-primary" />
      ))}
    </div>
    <p className="text-sm text-secondary-foreground leading-relaxed mb-5">"{t.text}"</p>
    <div className="flex items-center gap-2.5">
      <div className={`w-8 h-8 rounded-full ${t.color} flex items-center justify-center text-xs font-bold text-primary-foreground`}>
        {t.name[0]}
      </div>
      <span className="text-sm font-medium text-foreground">{t.name}</span>
    </div>
  </div>
);

const MarqueeRow = ({ items, direction = "left", speed = 40 }: { items: typeof row1; direction?: "left" | "right"; speed?: number }) => {
  // Double for seamless loop
  const doubled = [...items, ...items];

  return (
    <div className="relative overflow-hidden">
      {/* Edge fades */}
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />
      <div
        className={`flex gap-5 ${direction === "left" ? "animate-marquee" : "animate-marquee-reverse"}`}
        style={{ animationDuration: `${speed}s` }}
      >
        {doubled.map((t, i) => (
          <TestimonialCard key={i} t={t} />
        ))}
      </div>
    </div>
  );
};

const TestimonialsSection = () => {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="testimonials" ref={ref} className="py-32 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[150px] pointer-events-none" />

      {/* Header */}
      <div className={`text-center mb-14 relative z-10 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
        <span className="text-xs font-medium text-primary uppercase tracking-[0.3em]">— Early Listeners —</span>
        <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mt-4">
          People are already<br />
          <em className="text-gradient not-italic">sleeping better</em>
        </h2>
      </div>

      {/* Two marquee rows */}
      <div className={`space-y-5 transition-all duration-700 ${visible ? "opacity-100" : "opacity-0"}`} style={{ transitionDelay: "300ms" }}>
        <MarqueeRow items={row1} direction="left" speed={45} />
        <MarqueeRow items={row2} direction="right" speed={50} />
      </div>

      {/* Stats bar */}
      <div className={`max-w-3xl mx-auto mt-16 px-6 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`} style={{ transitionDelay: "500ms" }}>
        <div className="glass-card py-8 px-6 flex flex-wrap justify-center gap-8 md:gap-16">
          {stats.map((s, i) => (
            <div key={i} className="text-center">
              <p className="text-3xl md:text-4xl font-bold text-foreground font-serif">{s.value}</p>
              <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
