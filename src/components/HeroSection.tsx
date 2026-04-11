import { useEffect, useState } from "react";
import { Play, ArrowDown } from "lucide-react";
import heroPhone from "@/assets/hero-phone.png";
import AudioWaveform from "@/components/ui/AudioWaveform";

const HeroSection = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(true);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
      {/* Aurora blobs */}
      <div className="absolute top-20 left-10 w-96 h-96 rounded-full bg-primary/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-20 right-10 w-80 h-80 rounded-full bg-accent/10 blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center relative z-10">
        {/* Left content */}
        <div className={`space-y-8 transition-all duration-1000 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/5">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-xs font-medium text-primary uppercase tracking-wider">Your Nightly News Sleepcast</span>
          </div>

          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold leading-[0.95] tracking-tight">
            Stop{" "}
            <span className="text-gradient">Scrolling.</span>
            <br />
            Start{" "}
            <em className="text-gradient not-italic">sleeping.</em>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-lg leading-relaxed">
            SnooNews turns the day's top news into a personalized audio sleepcast. 
            Stay informed while you drift off — no screens, no anxiety.
          </p>

          <div className="flex flex-col sm:flex-row items-start gap-4">
            <div className="flex items-center gap-3 group cursor-pointer">
              <div className="w-14 h-14 rounded-full bg-primary flex items-center justify-center group-hover:scale-110 transition-transform pulse-glow">
                <Play className="w-6 h-6 text-primary-foreground ml-0.5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">Listen to a sample</p>
                <p className="text-xs text-muted-foreground">2 min preview</p>
              </div>
            </div>

            <div className="flex gap-3 w-full sm:w-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 sm:w-64 px-5 py-3.5 rounded-full bg-secondary border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
              <button className="px-6 py-3.5 rounded-full bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition-opacity whitespace-nowrap">
                Join Beta
              </button>
            </div>
          </div>

          <p className="text-xs text-muted-foreground">
            Free on iOS & Android. Currently in beta — join the waitlist.
          </p>
        </div>

        {/* Right side - Phone + waveform animation */}
        <div className={`relative flex flex-col items-center justify-center transition-all duration-1000 delay-300 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          {/* Orbiting particles */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-80 h-80 relative">
              {[0, 1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="absolute top-1/2 left-1/2 w-2 h-2 rounded-full bg-primary/60"
                  style={{
                    animation: `orbit ${8 + i * 2}s linear infinite`,
                    animationDelay: `${i * -1.5}s`,
                  }}
                />
              ))}
            </div>
          </div>

          {/* Phone mockup */}
          <div className="relative floating">
            <div className="absolute inset-0 bg-primary/20 blur-[80px] rounded-full" />
            <img
              src={heroPhone}
              alt="SnooNews app showing sleepcast player with purple audio waveform"
              className="relative w-72 md:w-80 lg:w-[500px] drop-shadow-2xl"
              width={800}
              height={1200}
            />
          </div>

          {/* Audio waveform below phone */}
          <div className="mt-6">
            <AudioWaveform />
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-xs text-muted-foreground">Scroll to explore</span>
        <ArrowDown className="w-4 h-4 text-muted-foreground" />
      </div>
    </section>
  );
};

export default HeroSection;
