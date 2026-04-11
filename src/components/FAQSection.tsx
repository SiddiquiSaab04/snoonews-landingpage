import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useEffect, useRef, useState } from "react";

const faqs = [
  {
    q: "How does SnooNews work?",
    a: "SnooNews curates the latest news from your chosen categories and converts them into calming audio sleepcasts narrated by soothing voices. Just pick your topics, choose a narrator, layer on ambient sounds, and press play at bedtime.",
  },
  {
    q: "Is the content updated daily?",
    a: "Yes! Every evening, fresh news stories are compiled and narrated so you never hear the same sleepcast twice. Wake up informed without ever opening a screen before bed.",
  },
  {
    q: "Can I choose which topics I hear about?",
    a: "Absolutely. You can select from tech, world news, sports, culture, finance, science, health, and more. Mix and match to build your perfect nightly briefing.",
  },
  {
    q: "What ambient sounds are available?",
    a: "We offer rain, ocean waves, fireplace crackling, white noise, forest sounds, thunderstorms, and more. You can layer them on top of the narration or listen to them on their own.",
  },
  {
    q: "Does SnooNews have a sleep timer?",
    a: "Yes — set a timer and the audio will gently fade out so you're never jolted awake. You can also configure auto-stop after a set number of stories.",
  },
  {
    q: "Is there a free trial?",
    a: "We're currently in beta! Join the waitlist to get early access completely free. Early adopters will also receive a lifetime discount when we launch.",
  },
];

const FAQSection = () => {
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
    <section id="faq" ref={ref} className="relative py-32">
      <div className="absolute inset-0 aurora-bg pointer-events-none opacity-50" />
      <div className="container mx-auto px-6 relative z-10 max-w-3xl">
        <div className={`text-center mb-16 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <span className="text-xs font-medium text-primary uppercase tracking-[0.2em]">FAQ</span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold mt-4">
            Got <span className="text-gradient">questions?</span>
          </h2>
          <p className="text-muted-foreground mt-4 text-sm max-w-md mx-auto">
            Everything you need to know about SnooNews and how it helps you sleep better.
          </p>
        </div>

        <Accordion type="single" collapsible className="space-y-3">
          {faqs.map((faq, i) => (
            <AccordionItem
              key={i}
              value={`item-${i}`}
              className={`glass-card px-6 border-border/30 transition-all duration-500 ${
                visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
              style={{ transitionDelay: `${200 + i * 80}ms` }}
            >
              <AccordionTrigger className="text-sm font-medium text-foreground hover:no-underline hover:text-primary transition-colors py-5">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground leading-relaxed pb-5">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export default FAQSection;
