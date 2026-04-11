const AudioWaveform = () => {
  const bars = 60;
  
  return (
    <div className="flex items-center justify-center gap-[2px] h-24 w-full">
      {Array.from({ length: bars }).map((_, i) => {
        const delay = (i * 0.08) % 2;
        const maxHeight = Math.sin((i / bars) * Math.PI) * 100;
        
        return (
          <div
            key={i}
            className="w-[3px] rounded-full bg-primary"
            style={{
              height: `${Math.max(maxHeight, 10)}%`,
              animation: `wave-bar ${1.2 + Math.random() * 0.8}s ease-in-out ${delay}s infinite`,
              opacity: 0.5 + Math.sin((i / bars) * Math.PI) * 0.5,
            }}
          />
        );
      })}
    </div>
  );
};

export default AudioWaveform;
