import { useEffect, useRef, useState } from "react";
import { Apple, Smartphone } from "lucide-react";
import nightSky from "@/assets/night-sky-bg.jpg";

const CTASection = () => {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="cta" ref={ref} className="py-32 relative overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img src={nightSky} alt="" className="w-full h-full object-cover opacity-30" loading="lazy" width={1920} height={1080} />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background/40" />
      </div>

      <div className={`container mx-auto px-6 text-center relative z-10 transition-all duration-1000 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}>
        <h2 className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold mb-6">
          Ready to sleep{" "}
          <span className="text-gradient">informed?</span>
        </h2>
        <p className="text-lg text-muted-foreground max-w-xl mx-auto mb-10">
          Stop doomscrolling. Start sleeping better. Join the beta and be the first to experience your personalized nightly news sleepcast.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full sm:w-80 px-6 py-4 rounded-full bg-secondary border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
          />
          <button className="w-full sm:w-auto px-8 py-4 rounded-full bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity pulse-glow">
            Get Early Access
          </button>
        </div>

        <div className="flex items-center justify-center gap-8 text-muted-foreground">
          <div className="flex items-center gap-2">
            <Apple className="w-5 h-5" />
            <span className="text-sm">App Store — Coming Soon</span>
          </div>
          <div className="flex items-center gap-2">
            <Smartphone className="w-5 h-5" />
            <span className="text-sm">Google Play — Coming Soon</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
