const headlines = [
  "🌍 World News",
  "💻 Tech & AI",
  "📈 Markets & Finance",
  "🏀 Sports",
  "🎭 Culture & Arts",
  "🧬 Science & Health",
  "🌱 Climate",
  "🚀 Startups",
  "📱 Mobile",
  "🎵 Music & Entertainment",
];

const LogoSlider = () => {
  return (
    <div className="relative py-8 overflow-hidden border-y border-border/20">
      <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

      <div className="flex animate-[marquee_30s_linear_infinite]">
        {[...headlines, ...headlines].map((item, i) => (
          <div
            key={i}
            className="flex items-center gap-2 px-8 shrink-0"
          >
            <span className="text-sm font-medium text-muted-foreground whitespace-nowrap hover:text-primary transition-colors">
              {item}
            </span>
            <span className="w-1 h-1 rounded-full bg-border" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default LogoSlider;
