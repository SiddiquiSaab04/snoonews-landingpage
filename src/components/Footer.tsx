import { Moon } from "lucide-react";

const footerLinks = [
  {
    title: "Product",
    links: ["Features", "How It Works", "Pricing", "FAQ"],
  },
  {
    title: "Company",
    links: ["About", "Blog", "Careers", "Press"],
  },
  {
    title: "Legal",
    links: ["Privacy", "Terms", "Cookie Policy"],
  },
];

const Footer = () => (
  <footer className="relative pt-20 pb-10 border-t border-border/20">
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />

    <div className="container mx-auto px-6">
      <div className="grid md:grid-cols-[2fr_1fr_1fr_1fr] gap-12 mb-16">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Moon className="w-5 h-5 text-primary" />
            <span className="font-serif text-xl font-bold text-foreground">
              Snoo<span className="text-gradient">News</span>
            </span>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed max-w-xs mb-6">
            Fall asleep informed, wake up refreshed. The world's first AI-narrated sleep newscast.
          </p>
          <div className="flex gap-3">
            {["X", "in", "IG"].map((social) => (
              <a
                key={social}
                href="#"
                className="w-8 h-8 rounded-full border border-border/50 flex items-center justify-center text-xs text-muted-foreground hover:text-primary hover:border-primary/50 transition-all"
              >
                {social}
              </a>
            ))}
          </div>
        </div>

        {/* Link columns */}
        {footerLinks.map((col) => (
          <div key={col.title}>
            <h4 className="text-sm font-semibold text-foreground mb-4 font-sans">{col.title}</h4>
            <ul className="space-y-2.5">
              {col.links.map((link) => (
                <li key={link}>
                  <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Bottom bar */}
      <div className="pt-8 border-t border-border/20 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} SnooNews. All rights reserved.
        </p>
        <p className="text-xs text-muted-foreground">
          Made with 💜 for better sleep
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
