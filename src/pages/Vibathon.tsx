import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { SiteHeader } from "@/components/SiteHeader";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import vibPoster from "@/assets/vibathon poster.png";
import vibLogo from "@/assets/vibathon logo.jpeg";
import manvithY from "@/assets/manvith y.jpeg";
import sumukhaSharmaK from "@/assets/sumukha sharma photo.jpeg";
import sumukhR from "@/assets/sumukh r.jpeg";
import joelKenedy from "@/assets/joel kenedy .jpeg";
import muraliS from "@/assets/murali s.jpeg";
import honnarajuB from "@/assets/honnaraju sir pic .jpeg";
import saranVelmurugan from "@/assets/saran velmurugan.jpeg";
import poorviMaam from "@/assets/poorvi maam.jpeg";
import rajeshwariMaam from "@/assets/rajeshwari maam.jpeg";
import technotask from "@/assets/technotask.png";
import kdemLogo from "@/assets/KDEM-Logo-Resize-1.png";
import saredufyLogo from "@/assets/Saredufy logo.jpeg";
import {
  ArrowUp, Award, Calendar, Clock, Code2, Cpu, Gift, Mail, Phone, Rocket, Sparkles, Trophy, Users, Wand2, ArrowLeft, Instagram, Linkedin, Zap, Brain, Palette,
} from "lucide-react";

const REGISTER_URL = "https://forms.gle/Wn1fJBWjbDn7D1Wh8"; // editable

const useCountdown = (target: Date) => {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const i = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(i);
  }, []);
  const diff = Math.max(0, target.getTime() - now);
  const d = Math.floor(diff / 86400000);
  const h = Math.floor((diff / 3600000) % 24);
  const m = Math.floor((diff / 60000) % 60);
  const s = Math.floor((diff / 1000) % 60);
  return { d, h, m, s };
};

const NavLinkLocal = ({ id, label }: { id: string; label: string }) => (
  <a href={`#${id}`} className="text-sm text-[hsl(var(--vib-muted))] hover:text-white transition-colors">
    {label}
  </a>
);

const SectionTitle = ({ kicker, title, sub }: { kicker: string; title: string; sub?: string }) => (
  <div className="text-center mb-12">
    <p className="text-xs uppercase tracking-[0.3em] text-[hsl(var(--vib-cyan))] mb-2">{kicker}</p>
    <h2 className="text-3xl md:text-5xl font-extrabold text-gradient-vib">{title}</h2>
    {sub && <p className="text-[hsl(var(--vib-muted))] mt-3">{sub}</p>}
  </div>
);

const Vibathon = () => {
  const [showTop, setShowTop] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const target = new Date("2026-05-09T09:00:00");
  const c = useCountdown(target);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 400);
    const onScroll = () => setShowTop(window.scrollY > 400);
    window.addEventListener("scroll", onScroll);
    return () => {
      clearTimeout(t);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  if (!loaded) {
    return (
      <div className="min-h-screen bg-[hsl(var(--vib-bg))] flex items-center justify-center">
        <div className="w-16 h-16 rounded-full border-4 border-[hsl(var(--vib-purple))]/30 border-t-[hsl(var(--vib-purple))] animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[hsl(var(--vib-bg))] text-[hsl(var(--vib-fg))] relative overflow-hidden">
      {/* ambient glows */}
      <div className="pointer-events-none fixed inset-0 -z-0">
        <div className="absolute top-1/4 -left-40 w-[600px] h-[600px] rounded-full bg-[hsl(var(--vib-blue))]/15 blur-3xl" />
        <div className="absolute bottom-0 -right-40 w-[600px] h-[600px] rounded-full bg-[hsl(var(--vib-purple))]/15 blur-3xl" />
      </div>

      {/* Sticky navbar */}
      <nav className="sticky top-0 z-50 glass-vib border-b border-[hsl(var(--vib-border))]">
        <div className="container mx-auto px-4 h-14 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 text-sm font-semibold hover:text-[hsl(var(--vib-cyan))] transition">
            <ArrowLeft className="w-4 h-4" /> Vibathon
          </Link>
          <div className="hidden md:flex items-center gap-6">
            <NavLinkLocal id="about" label="About" />
            <NavLinkLocal id="highlights" label="Highlights" />
            <NavLinkLocal id="rules" label="Rules" />
            <NavLinkLocal id="schedule" label="Schedule" />
            <NavLinkLocal id="prizes" label="Prizes" />
            <NavLinkLocal id="team" label="Team" />
            <NavLinkLocal id="faq" label="FAQ" />
            <NavLinkLocal id="contact" label="Contact" />
          </div>
          <Button asChild size="sm" className="bg-gradient-to-r from-[hsl(var(--vib-blue))] to-[hsl(var(--vib-purple))] text-white border-0">
            <a href={REGISTER_URL} target="_blank" rel="noopener noreferrer">Register</a>
          </Button>
        </div>
      </nav>

      <div className="relative z-10">
        <SiteHeader variant="vib" />

        {/* Hero */}
        <section className="container mx-auto px-4 py-12 md:py-20 text-center grid-bg relative">
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <div className="absolute top-10 left-10 animate-float opacity-20">
              <Code2 className="w-8 h-8 text-[hsl(var(--vib-cyan))]" />
            </div>
            <div className="absolute top-20 right-20 animate-float opacity-20" style={{ animationDelay: '1s' }}>
              <Cpu className="w-8 h-8 text-[hsl(var(--vib-purple))]" />
            </div>
            <div className="absolute bottom-20 left-20 animate-float opacity-20" style={{ animationDelay: '2s' }}>
              <Zap className="w-8 h-8 text-[hsl(var(--vib-blue))]" />
            </div>
          </div>
          <div className="max-w-4xl mx-auto animate-fade-in-up">
            <img src={vibLogo} alt="Vibathon logo" width={192} height={192} className="w-48 h-48 mx-auto mb-6 logo-circle-vib animate-float" />
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-vib text-xs font-medium mb-6">
              <Sparkles className="w-3.5 h-3.5 text-[hsl(var(--vib-cyan))]" />
              6-Hour State-Level Hackathon
            </div>
            <h1 className="text-[3.75rem] md:text-[5rem] lg:text-[6.25rem] font-black tracking-[0.14em] text-white mb-2">
              VIBATHON
            </h1>
            <p className="text-2xl md:text-3xl font-bold text-[hsl(var(--vib-purple))] mb-4">2026</p>
            <p className="text-xl md:text-2xl text-[hsl(var(--vib-muted))] font-light italic mb-8">
              "Code the Vibe. Build the Future."
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm md:text-base mb-10">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-lg glass-vib">
                <Calendar className="w-4 h-4 text-[hsl(var(--vib-cyan))]" /> May 9, 2026
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-lg glass-vib">
                <Clock className="w-4 h-4 text-[hsl(var(--vib-cyan))]" /> 6-Hour Hackathon
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-lg glass-vib">
                <Users className="w-4 h-4 text-[hsl(var(--vib-cyan))]" /> State-Level Event
              </span>
            </div>

            {/* Countdown */}
            <div className="grid grid-cols-4 gap-3 max-w-xl mx-auto mb-10">
              {[
                { v: c.d, l: "Days" }, { v: c.h, l: "Hours" }, { v: c.m, l: "Mins" }, { v: c.s, l: "Secs" },
              ].map((x) => (
                <div key={x.l} className="glass-vib rounded-xl py-4">
                  <div className="text-3xl md:text-4xl font-bold text-gradient-vib">{String(x.v).padStart(2, "0")}</div>
                  <div className="text-[10px] md:text-xs uppercase tracking-widest text-[hsl(var(--vib-muted))] mt-1">{x.l}</div>
                </div>
              ))}
            </div>

            <Button asChild size="lg" className="bg-gradient-to-r from-[hsl(var(--vib-blue))] to-[hsl(var(--vib-purple))] text-white border-0 animate-glow text-base px-8 h-12">
              <a href={REGISTER_URL} target="_blank" rel="noopener noreferrer">
                Register Now <Rocket className="ml-2 w-4 h-4" />
              </a>
            </Button>
          </div>
        </section>

        {/* About */}
        <section id="about" className="container mx-auto px-4 py-20">
          <SectionTitle kicker="About" title="About Vibathon" />
          <div className="max-w-3xl mx-auto text-center text-[hsl(var(--vib-muted))] text-lg leading-relaxed mb-10">
            <p className="italic">
              Vibathon is a <span className="text-white font-semibold">6-hour state-level vibe coding hackathon</span> organized
              under <span className="text-[hsl(var(--vib-cyan))] font-semibold">TechBiz Nexus</span> — the CS &amp; BS Department
              Association of Maharaja Institute of Technology Mysore. Participants build interactive full-stack websites using
              AI agents, competing for exciting rewards.
            </p>
          </div>

          {/* Poster */}
          <div className="max-w-md mx-auto mb-12 animate-scale-in">
            <div className="relative rounded-2xl overflow-hidden border border-[hsl(var(--vib-border))] shadow-[0_20px_60px_-20px_hsl(var(--vib-purple)/0.6)]">
              <img src={vibPoster} alt="Vibathon 2026 official poster" className="w-full h-auto" />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-5xl mx-auto">
            {[
              { icon: Brain, t: "AI-Powered Development", d: "Build interactive websites with the help of AI agents and modern tools." },
              { icon: Code2, t: "Full-Stack Focus", d: "Create complete full-stack web applications in just 6 hours." },
              { icon: Users, t: "Cross-College Teams", d: "Team up with students from any college — 2 to 4 members per team." },
              { icon: Sparkles, t: "Innovation First", d: "Push boundaries with creative solutions and cutting-edge technology." },
            ].map((h) => (
              <div key={h.t} className="glass-vib rounded-2xl p-5 hover:-translate-y-1 hover:border-[hsl(var(--vib-purple))]/60 transition-all duration-300">
                <div className="w-11 h-11 rounded-lg bg-gradient-to-br from-[hsl(var(--vib-blue))] to-[hsl(var(--vib-purple))] flex items-center justify-center mb-3">
                  <h.icon className="w-5 h-5 text-white" />
                </div>
                <h3 className="font-bold mb-1 italic">{h.t}</h3>
                <p className="text-sm text-[hsl(var(--vib-muted))] italic">{h.d}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Highlights */}
        <section id="highlights" className="container mx-auto px-4 py-20">
          <SectionTitle kicker="Highlights" title="Event Highlights" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
            {[
              { icon: Clock, t: "6-Hour Sprint", d: "Intense, focused hackathon in a single day." },
              { icon: Code2, t: "Full-Stack Websites", d: "Build complete interactive web applications." },
              { icon: Wand2, t: "AI Agents Allowed", d: "Leverage AI tools to accelerate development." },
              { icon: Users, t: "Cross-College Teams", d: "Participants from different colleges can team up." },
              { icon: Cpu, t: "2–4 Members", d: "Flexible team sizes for optimal collaboration." },
              { icon: Trophy, t: "Exciting Rewards", d: "Recognition and prizes for top teams." },
            ].map((h) => (
              <div key={h.t} className="glass-vib rounded-2xl p-6 hover:-translate-y-1 hover:border-[hsl(var(--vib-purple))]/60 transition-all duration-300 animate-card-pop">
                <div className="w-11 h-11 rounded-lg bg-gradient-to-br from-[hsl(var(--vib-blue))] to-[hsl(var(--vib-purple))] flex items-center justify-center mb-4">
                  <h.icon className="w-5 h-5 text-white" />
                </div>
                <h3 className="font-bold text-lg mb-1 italic">{h.t}</h3>
                <p className="text-sm text-[hsl(var(--vib-muted))] italic">{h.d}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Rules */}
        <section id="rules" className="container mx-auto px-4 py-20">
          <SectionTitle kicker="Guidelines" title="Rules & Guidelines" />
          <div className="max-w-3xl mx-auto grid gap-3">
            {[
              "Each team must have 2 to 4 members.",
              "Cross-college teams are allowed — participants from different colleges can form a team.",
              "All projects must be built during the 6-hour hackathon window.",
              "Use of AI tools (ChatGPT, Copilot, Cursor, etc.) is allowed and encouraged.",
              "Projects must be full-stack or interactive web applications.",
              "Pre-built templates or previously developed code is not allowed.",
              "Teams must present a working demo at the end of the hackathon.",
              "Judges' decisions are final and binding.",
            ].map((r, i) => (
              <div key={i} className="glass-vib rounded-xl px-5 py-4 flex items-start gap-3">
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[hsl(var(--vib-blue))] to-[hsl(var(--vib-purple))] flex items-center justify-center text-xs font-bold flex-shrink-0">
                  {i + 1}
                </div>
                <p className="text-white italic font-semibold">{r}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Schedule */}
        <section id="schedule" className="container mx-auto px-4 py-20">
          <SectionTitle kicker="Timeline" title="Event Schedule" />
          <div className="max-w-2xl mx-auto relative">
            <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-[hsl(var(--vib-blue))] to-[hsl(var(--vib-purple))]" />
            {[
              { time: "9:00 AM", t: "Opening Ceremony", d: "Inauguration, rules briefing, and team check-in." },
              { time: "9:30 AM", t: "Hacking Begins!", d: "6-hour coding sprint starts." },
              { time: "12:30 PM", t: "Mid Check-in", d: "Progress review and mentor guidance." },
              { time: "1:00 PM", t: "Lunch Break", d: "Recharge and network with other teams." },
              { time: "3:30 PM", t: "Submissions Close", d: "Final code push and demo preparation." },
              { time: "4:00 PM", t: "Demos & Judging", d: "Present your project to the judges." },
              { time: "5:00 PM", t: "Results & Awards", d: "Winners announced and prizes distributed!" },
            ].map((s, i) => (
              <div key={i} className="relative pl-12 pb-6 last:pb-0">
                <div className="absolute left-0 top-1 w-9 h-9 rounded-full bg-[hsl(var(--vib-bg))] border-2 border-[hsl(var(--vib-purple))] flex items-center justify-center font-bold text-sm">
                  {i + 1}
                </div>
                <div className="glass-vib rounded-xl p-4">
                  <p className="text-xs text-[hsl(var(--vib-cyan))] font-mono mb-1">{s.time}</p>
                  <h4 className="font-bold italic">{s.t}</h4>
                  <p className="text-sm text-[hsl(var(--vib-muted))] italic">{s.d}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Prizes */}
        <section id="prizes" className="container mx-auto px-4 py-20">
          <SectionTitle kicker="Rewards" title="Prizes & Rewards" />
          <div className="grid md:grid-cols-3 gap-5 max-w-5xl mx-auto">
            {[
              { t: "Exciting Prize Pool", d: "Curated rewards for the top performing teams of Vibathon 2026.", icon: Gift },
              { t: "Recognition & Certificates", d: "Official certificates for all participants and special recognition for finalists.", icon: Award },
              { t: "Opportunities Beyond", d: "Visibility, networking and growth pathways with industry partners.", icon: Rocket },
            ].map((p) => (
              <div key={p.t} className="glass-vib rounded-2xl p-6 text-center hover:-translate-y-1 transition-all">
                <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-gradient-to-br from-[hsl(var(--vib-blue))] to-[hsl(var(--vib-purple))] flex items-center justify-center">
                  <p.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="font-bold text-lg mb-1 italic">{p.t}</h3>
                <p className="text-sm text-[hsl(var(--vib-muted))] italic">{p.d}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Team */}
        <section id="team" className="container mx-auto px-4 py-20">
          <SectionTitle kicker="Organizers" title="Organizing Team" sub="Under TechBiz Nexus · CS & BS Department" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto mb-6">
            {[
              { n: "Dr. Murali .S", r: "Chief Patron", image: muraliS },
              { n: "Dr. Honnaraju .B", r: "Convener", image: honnarajuB },
              { n: "Saran Velmurugan", r: "Organizer", image: saranVelmurugan },
            ].map((m) => (
              <div key={m.n} className="glass-vib rounded-2xl p-6 text-center animate-card-pop">
                {m.image ? (
                  <img src={m.image} alt={m.n} className="w-24 h-24 mx-auto rounded-full object-cover mb-4" />
                ) : (
                  <div className="w-24 h-24 mx-auto rounded-full bg-[hsl(var(--vib-blue))]/10 border border-[hsl(var(--vib-cyan))]/30 mb-4 flex items-center justify-center text-[hsl(var(--vib-cyan))]/70">
                    Photo coming soon
                  </div>
                )}
                <h4 className={`font-semibold ${['Dr. Murali .S', 'Dr. Honnaraju .B', 'Saran Velmurugan'].includes(m.n) ? 'text-xl' : 'text-lg'}`}>{m.n}</h4>
                <p className="text-sm text-[hsl(var(--vib-cyan))]">{m.r}</p>
              </div>
            ))}
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
            {[
              { n: "Rajeswari M", r: "Staff Coordinator", p: "9380964601", image: rajeshwariMaam },
              { n: "Poorvi S", r: "Staff Coordinator", p: "6364046324", image: poorviMaam },
              { n: "Manvith .Y", r: "Student Coordinator", p: "8951161342", image: manvithY },
              { n: "Sumukha Sharma .K", r: "Student Coordinator", p: "6361400654", image: sumukhaSharmaK },
              { n: "Sumukh .R", r: "Student Coordinator", p: "8660533783", image: sumukhR },
              { n: "Joel Kenedy", r: "Student Coordinator", p: "9964173965", image: joelKenedy },
            ].map((m) => (
              <div key={m.n} className="glass-vib rounded-2xl p-5 text-center hover:-translate-y-1 transition-transform duration-300 animate-card-pop">
                {m.image ? (
                  <img src={m.image} alt={m.n} className="w-20 h-20 mx-auto rounded-full object-cover mb-3" />
                ) : (
                  <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-[hsl(var(--vib-blue))] to-[hsl(var(--vib-purple))] mb-3" />
                )}
                <h4 className="font-semibold text-xl">{m.n}</h4>
                <p className="text-xs text-[hsl(var(--vib-cyan))] mb-1">{m.r}</p>
                {m.p ? (
                  <a href={`tel:+91${m.p}`} className="text-xs text-[hsl(var(--vib-muted))] hover:text-white">+91 {m.p}</a>
                ) : (
                  <p className="text-xs text-[hsl(var(--vib-muted))]">Contact details coming soon</p>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* In Association With */}
        <section className="container mx-auto px-4 py-20">
          <SectionTitle kicker="Partners" title="In Association With" sub="Our partners and supporters" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-4xl mx-auto">
            {[
              { n: "TECHNOTASK", image: technotask, url: "https://www.justdial.com/Mysore/Technotask-Business-Solutions-Kuvempunagar/0821PX821-X821-211003213918-J2Y3_BZDET" },
              { n: "KDEM", image: kdemLogo, url: "https://karnatakadigital.in/" },
              { n: "SAREDUFY", image: saredufyLogo, url: "https://saredufywpa.in/" },
            ].map((p, i) => (
              <div key={i} className="glass-vib rounded-xl p-5 flex flex-col items-center justify-center text-center min-h-[160px]">
                <a href={p.url} target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity">
                  <img src={p.image} alt={p.n} className="w-20 h-20 object-contain mb-3" />
                </a>
                <p className="text-sm font-semibold leading-tight">{p.n}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Register */}
        <section id="register" className="container mx-auto px-4 py-20">
          <SectionTitle kicker="Join Us" title="Register Your Team" sub="Secure your spot at Vibathon 2026. Click below to fill out the registration form." />
          <div className="glass-vib max-w-2xl mx-auto rounded-3xl p-10 text-center">
            <Button asChild size="lg" className="bg-gradient-to-r from-[hsl(var(--vib-blue))] to-[hsl(var(--vib-purple))] text-white border-0 px-8 h-12">
              <a href={REGISTER_URL} target="_blank" rel="noopener noreferrer">
                Register on Google Forms <Rocket className="ml-2 w-4 h-4" />
              </a>
            </Button>
            <p className="text-xs text-[hsl(var(--vib-muted))] mt-4">Team size: 2–4 members · Cross-college teams welcome</p>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="container mx-auto px-4 py-20">
          <SectionTitle kicker="Questions" title="Frequently Asked Questions" />
          <div className="max-w-3xl mx-auto glass-vib rounded-2xl p-2 md:p-4">
            <Accordion type="single" collapsible className="w-full">
              {[
                { q: "Who can participate?", a: "All college students from any institution across the state are welcome to participate." },
                { q: "Can I use AI tools?", a: "Absolutely. AI tools like ChatGPT, Copilot, Cursor, and AI agents are encouraged — that's the whole vibe." },
                { q: "Do I need prior experience?", a: "No prior hackathon experience is required. Curiosity and willingness to build matter most." },
                { q: "What are the team rules?", a: "Teams must have 2 to 4 members. Cross-college teams are allowed and encouraged." },
                { q: "Is there a registration fee?", a: "Details about registration will be shared on the registration form." },
                { q: "What should I bring?", a: "Bring your laptop, charger, and any peripherals you need. Internet and refreshments will be provided." },
                { q: "Can I start building before the event?", a: "No. All projects must be built within the 6-hour hackathon window. Pre-built code is not allowed." },
              ].map((f, i) => (
                <AccordionItem key={i} value={`f-${i}`} className="border-[hsl(var(--vib-border))]">
                  <AccordionTrigger className="text-left text-white hover:text-[hsl(var(--vib-cyan))]">{f.q}</AccordionTrigger>
                  <AccordionContent className="text-[hsl(var(--vib-muted))]">{f.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="container mx-auto px-4 py-20">
          <SectionTitle kicker="Get in Touch" title="Contact" />
          <div className="grid md:grid-cols-3 gap-5 max-w-4xl mx-auto">
            <a href="mailto:csbs.mitm@gmail.com" className="glass-vib rounded-2xl p-6 text-center hover:-translate-y-1 transition-all">
              <Mail className="w-7 h-7 mx-auto mb-3 text-[hsl(var(--vib-cyan))]" />
              <h4 className="font-semibold mb-1">Email</h4>
              <p className="text-sm text-[hsl(var(--vib-muted))]">csbs.mitm@gmail.com</p>
            </a>
            <div className="glass-vib rounded-2xl p-6 text-center">
              <Phone className="w-7 h-7 mx-auto mb-3 text-[hsl(var(--vib-cyan))]" />
              <h4 className="font-semibold mb-1">Phone</h4>
              <p className="text-sm text-[hsl(var(--vib-muted))] mb-2">
                <a href="tel:+918951161342" className="hover:text-white">+91 8951161342</a>
              </p>
              <p className="text-sm text-[hsl(var(--vib-muted))]">
                <a href="tel:+916361400654" className="hover:text-white">+91 6361400654</a>
              </p>
            </div>
            <div className="glass-vib rounded-2xl p-6 text-center">
              <Sparkles className="w-7 h-7 mx-auto mb-3 text-[hsl(var(--vib-cyan))]" />
              <h4 className="font-semibold mb-3">Social</h4>
              <div className="flex justify-center gap-3">
                <a href="https://www.instagram.com/csbs_fam?igsh=Mnh5OHZsZWJnbnlj" className="hover:text-[hsl(var(--vib-cyan))]"><Instagram className="w-5 h-5" /></a>
                <a href="https://www.linkedin.com/company/csbs-mitm/" className="hover:text-[hsl(var(--vib-cyan))]"><Linkedin className="w-5 h-5" /></a>
              </div>
            </div>
          </div>
        </section>

        <footer className="border-t border-[hsl(var(--vib-border))] py-6 text-center text-[hsl(var(--vib-muted))] text-sm">
          © 2026 TechBiz Nexus · Department of CS &amp; BS · MIT Mysore
        </footer>
      </div>

      {/* Back to top */}
      {showTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-6 right-6 z-50 w-12 h-12 rounded-full bg-gradient-to-br from-[hsl(var(--vib-blue))] to-[hsl(var(--vib-purple))] text-white flex items-center justify-center shadow-[0_10px_30px_hsl(var(--vib-purple)/0.5)] hover:scale-110 transition"
          aria-label="Back to top"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}
    </div>
  );
};

export default Vibathon;
