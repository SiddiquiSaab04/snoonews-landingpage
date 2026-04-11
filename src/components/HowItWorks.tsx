import { useEffect, useRef, useState } from "react";
import phoneMockup from "@/assets/phone-mockup.png";

const steps = [
  {
    num: "01",
    title: "Pick Your Categories",
    description: "Choose the news topics you care about — tech, world, sports, culture, finance — it's all yours.",
    side: "left",
  },
  {
    num: "02",
    title: "Choose Your Narrator",
    description: "Select from multiple narrator voices to find the one that relaxes you most.",
    side: "left",
  },
  {
    num: "03",
    title: "Set the Sound",
    description: "Layer on background sounds — rain, fireplace, ocean, white noise — for the perfect sleep environment.",
    side: "right",
  },
  {
    num: "04",
    title: "Press Play & Drift Off",
    description: "Hit play at bedtime and wake up informed. No screens, no scrolling, just rest.",
    side: "right",
  },
];

const HowItWorks = () => {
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

  const leftSteps = steps.filter(s => s.side === "left");
  const rightSteps = steps.filter(s => s.side === "right");

  return (
    <section id="how-it-works" ref={ref} className="relative py-32 overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-primary/5 blur-[200px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className={`text-center mb-20 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <span className="text-xs font-medium text-primary uppercase tracking-[0.3em]">— How it works —</span>
          <h2 className="font-serif text-4xl md:text-6xl font-bold mt-4">
            Four steps to{" "}
            <em className="text-gradient not-italic">better rest</em>
          </h2>
        </div>

        {/* Desktop layout: steps left, phone center, steps right */}
        <div className="hidden lg:grid lg:grid-cols-[1fr_auto_1fr] gap-8 items-center max-w-6xl mx-auto">
          {/* Left steps */}
          <div className="flex flex-col gap-16 justify-center">
            {leftSteps.map((step, i) => (
              <div
                key={step.num}
                className={`text-right transition-all duration-700 ${visible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"}`}
                style={{ transitionDelay: `${(i + 1) * 200}ms` }}
              >
                <div className="flex items-center justify-end gap-3 mb-2">
                  <div className="h-px w-10 bg-primary/50" />
                  <span className="text-primary font-mono text-sm font-semibold">{step.num}</span>
                </div>
                <h3 className="font-serif text-xl font-bold text-foreground mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed max-w-xs ml-auto">{step.description}</p>
              </div>
            ))}
          </div>

          {/* Phone mockup center */}
          <div className={`relative transition-all duration-1000 ${visible ? "opacity-100 scale-100" : "opacity-0 scale-90"}`} style={{ transitionDelay: "300ms" }}>
            <div className="relative w-[600px]">
              {/* Glow behind phone */}
              <div className="absolute inset-0 bg-primary/10 blur-[60px] rounded-full scale-125" />
              <img
                src={phoneMockup}
                alt="SnooNews app interface showing category selection"
                className="relative z-10 w-full floating"
                loading="lazy"
                width={512}
                height={1024}
              />
              {/* Floating dots */}
              <div className="absolute -bottom-4 -left-4 w-2 h-2 rounded-full bg-primary/40 animate-pulse" />
              <div className="absolute -top-4 -right-4 w-1.5 h-1.5 rounded-full bg-primary/30 animate-pulse animation-delay-400" />
              <div className="absolute bottom-20 -right-8 w-1 h-1 rounded-full bg-accent/40 animate-pulse animation-delay-800" />
            </div>
          </div>

          {/* Right steps */}
          <div className="flex flex-col gap-16 justify-center">
            {rightSteps.map((step, i) => (
              <div
                key={step.num}
                className={`text-left transition-all duration-700 ${visible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"}`}
                style={{ transitionDelay: `${(i + 1) * 200 + 200}ms` }}
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="h-px w-10 bg-primary/50" />
                  <span className="text-primary font-mono text-sm font-semibold">{step.num}</span>
                </div>
                <h3 className="font-serif text-xl font-bold text-foreground mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">{step.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile layout: phone top, steps stacked */}
        <div className="lg:hidden">
          <div className={`flex justify-center mb-12 transition-all duration-700 ${visible ? "opacity-100 scale-100" : "opacity-0 scale-90"}`}>
            <div className="relative w-[220px]">
              <div className="absolute inset-0 bg-primary/10 blur-[40px] rounded-full scale-125" />
              <img
                src={phoneMockup}
                alt="SnooNews app interface"
                className="relative z-10 w-full"
                loading="lazy"
                width={512}
                height={1024}
              />
            </div>
          </div>
          <div className="grid sm:grid-cols-2 gap-6 max-w-lg mx-auto">
            {steps.map((step, i) => (
              <div
                key={step.num}
                className={`transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
                style={{ transitionDelay: `${(i + 1) * 150}ms` }}
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="h-px w-8 bg-primary/50" />
                  <span className="text-primary font-mono text-sm font-semibold">{step.num}</span>
                </div>
                <h3 className="font-serif text-lg font-bold text-foreground mb-1">{step.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
