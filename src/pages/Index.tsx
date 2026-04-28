import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { SiteHeader } from "@/components/SiteHeader";
import techbizLogo from "@/assets/techbiz-logo.png";
import vibLogo from "@/assets/vibathon logo.jpeg";
import herLogo from "@/assets/hervision logo.jpeg";
import { ArrowRight, Code2, Sparkles } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-[hsl(var(--landing-bg))] text-[hsl(var(--landing-fg))] relative overflow-hidden">
      {/* Background glows */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-0 -left-32 w-[500px] h-[500px] rounded-full bg-[hsl(var(--vib-blue))]/20 blur-3xl" />
        <div className="absolute bottom-0 -right-32 w-[500px] h-[500px] rounded-full bg-[hsl(var(--her-pink-deep))]/15 blur-3xl" />
      </div>

      <div className="relative z-10">
        <SiteHeader variant="landing" />

        {/* Hero */}
        <section className="container mx-auto px-4 pt-10 pb-16 text-center flex flex-col items-center">
          <div className="animate-float mb-6">
            <img
              src={techbizLogo}
              alt="TechBiz Nexus association logo"
              width={160}
              height={160}
              className="w-32 h-32 md:w-40 md:h-40 logo-circle-landing"
            />
          </div>
          <p className="uppercase tracking-[0.4em] text-xs md:text-sm text-white/60 mb-3 animate-fade-in">
            TechBiz Nexus Presents
          </p>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-extrabold leading-tight">
            <span className="bg-gradient-to-r from-[hsl(var(--vib-cyan))] via-[hsl(var(--vib-blue))] to-[hsl(var(--vib-purple))] bg-clip-text text-transparent animate-fade-in-up inline-block">Two Events!</span>
            <br />
            <span className="bg-gradient-to-r from-[hsl(var(--vib-purple))] via-[hsl(var(--vib-blue))] to-[hsl(var(--vib-cyan))] bg-clip-text text-transparent animate-fade-in-up inline-block" style={{ animationDelay: '0.2s' }}>One Stage!</span>
          </h2>
          <p className="mt-4 text-white/70 max-w-2xl text-base md:text-lg animate-fade-in">
            The CS &amp; BS Department Association invites you to our flagship technical and
            non-technical events of 2026.
          </p>
        </section>

        {/* Event Cards */}
        <section className="container mx-auto px-4 pb-24">
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Vibathon Card */}
            <div className="group glass-vib rounded-2xl overflow-hidden border border-white/10 hover:border-[hsl(var(--vib-purple))]/60 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_60px_-20px_hsl(var(--vib-purple)/0.6)] animate-scale-in">
              <div className="relative aspect-square overflow-hidden">
                <img
                  src={vibLogo}
                  alt="Vibathon technical event logo"
                  className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4 flex items-center gap-1.5 px-3 py-1 rounded-full bg-[hsl(var(--vib-blue))]/30 backdrop-blur border border-[hsl(var(--vib-blue))]/50 text-xs font-semibold uppercase tracking-wider">
                  <Code2 className="w-3.5 h-3.5" /> Technical Event
                </div>
              </div>
              <div className="p-6 md:p-8">
                <h3 className="text-3xl md:text-4xl font-extrabold mb-2 text-gradient-vib">Vibathon</h3>
                <p className="text-white/70 mb-6">
                  6-hour state-level vibe coding hackathon — build full-stack websites with AI agents.
                </p>
                <Button asChild size="lg" className="w-full bg-gradient-to-r from-[hsl(var(--vib-blue))] to-[hsl(var(--vib-purple))] hover:opacity-90 text-white font-semibold border-0">
                  <Link to="/technical-event#top">
                    Register for Technical Event <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </Button>
              </div>
            </div>

            {/* HerVision Card */}
            <div className="group rounded-2xl overflow-hidden bg-white/5 backdrop-blur border border-white/10 hover:border-[hsl(var(--her-pink-deep))]/60 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_60px_-20px_hsl(var(--her-pink-deep)/0.6)] animate-scale-in">
              <div className="relative aspect-square overflow-hidden">
                <img
                  src={herLogo}
                  alt="HerVision non-technical event logo"
                  className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4 flex items-center gap-1.5 px-3 py-1 rounded-full bg-[hsl(var(--her-pink-deep))]/40 backdrop-blur border border-[hsl(var(--her-pink))]/60 text-xs font-semibold uppercase tracking-wider text-white">
                  <Sparkles className="w-3.5 h-3.5" /> Non-Technical Event
                </div>
              </div>
              <div className="p-6 md:p-8">
                <h3 className="text-3xl md:text-4xl font-extrabold mb-2 her-serif text-[hsl(var(--her-pink))]">
                  HerVision
                </h3>
                <p className="text-white/70 mb-6">
                  An idea-pitching platform empowering women to turn vision into opportunity.
                </p>
                <Button asChild size="lg" className="w-full bg-gradient-to-r from-[hsl(var(--her-pink-deep))] to-[hsl(var(--her-maroon))] hover:opacity-90 text-white font-semibold border-0">
                  <Link to="/non-technical-event#top">
                    Register for Non-Technical Event <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        <footer className="border-t border-white/10 py-6 text-center text-white/50 text-sm">
          © 2026 TechBiz Nexus · Department of CS &amp; BS · MIT Mysore
        </footer>
      </div>
    </div>
  );
};

export default Index;
