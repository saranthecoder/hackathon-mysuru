import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { SiteHeader } from "@/components/SiteHeader";
import herPoster from "@/assets/hervision-poster.jpg";
import herLogo from "@/assets/hervision logo.jpeg";
import likhithaDH from "@/assets/likhitha d h.jpeg";
import srividhyaGM from "@/assets/srividhya g m.jpeg";
import nimishaE from "@/assets/nimisha e.jpeg";
import chetana from "@/assets/chetana.jpeg";
import {
  ArrowLeft,
  Calendar,
  Clock,
  Flower2,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  Trophy,
  Users,
} from "lucide-react";

const REGISTER_URL = "https://forms.gle/MHwMbqjrtBDPfd4z5"; // editable

const useCountdown = (target: Date) => {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const i = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(i);
  }, []);
  const diff = Math.max(0, target.getTime() - now);
  return {
    d: Math.floor(diff / 86400000),
    h: Math.floor((diff / 3600000) % 24),
    m: Math.floor((diff / 60000) % 60),
    s: Math.floor((diff / 1000) % 60),
  };
};

const Title = ({ kicker, title }: { kicker?: string; title: string }) => (
  <div className="text-center mb-12">
    {kicker ? (
      <p className="text-xs uppercase tracking-[0.35em] text-[hsl(var(--her-pink-deep))] mb-2">
        {kicker}
      </p>
    ) : null}
    <h2 className="text-3xl md:text-5xl her-serif font-bold text-[hsl(var(--her-maroon))]">
      {title}
    </h2>
    <div className="mt-3 flex justify-center">
      <Flower2 className="w-5 h-5 text-[hsl(var(--her-pink-deep))]" />
    </div>
  </div>
);

const HerVision = () => {
  const c = useCountdown(new Date("2026-05-09T09:00:00"));
  const [activeDomain, setActiveDomain] = useState("SDG 1");

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  return (
    <div className="min-h-screen bg-[hsl(var(--her-bg))] text-[hsl(var(--her-fg))] relative">
      {/* soft blossoms backdrop */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 -left-32 w-[500px] h-[500px] rounded-full bg-[hsl(var(--her-pink))]/40 blur-3xl" />
        <div className="absolute bottom-0 -right-32 w-[500px] h-[500px] rounded-full bg-[hsl(var(--her-pink-deep))]/30 blur-3xl" />
      </div>

      {/* Sakura petals — falling (fixed, scattered, low opacity) */}
      <div
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        aria-hidden="true"
      >
        {[
          { l: "8%", d: "16s", delay: "0s", op: 0.35, drift: "30px", size: 14 },
          {
            l: "22%",
            d: "20s",
            delay: "4s",
            op: 0.25,
            drift: "-40px",
            size: 10,
          },
          { l: "38%", d: "14s", delay: "2s", op: 0.3, drift: "50px", size: 16 },
          {
            l: "55%",
            d: "22s",
            delay: "7s",
            op: 0.22,
            drift: "-30px",
            size: 12,
          },
          {
            l: "70%",
            d: "18s",
            delay: "1s",
            op: 0.32,
            drift: "40px",
            size: 14,
          },
          {
            l: "85%",
            d: "24s",
            delay: "5s",
            op: 0.2,
            drift: "-50px",
            size: 11,
          },
          {
            l: "92%",
            d: "17s",
            delay: "9s",
            op: 0.28,
            drift: "20px",
            size: 13,
          },
        ].map((p, i) => (
          <span
            key={i}
            className="sakura-petal"
            style={{
              left: p.l,
              width: `${p.size}px`,
              height: `${p.size}px`,
              ["--petal-duration" as any]: p.d,
              ["--petal-delay" as any]: p.delay,
              ["--petal-opacity" as any]: p.op,
              ["--petal-drift" as any]: p.drift,
            }}
          />
        ))}
        {/* a few static, very subtle accents */}
        {[
          { t: "12%", l: "6%" },
          { t: "30%", l: "88%" },
          { t: "55%", l: "12%" },
          { t: "72%", l: "82%" },
          { t: "88%", l: "45%" },
        ].map((p, i) => (
          <span
            key={`s-${i}`}
            className="sakura-static"
            style={{ top: p.t, left: p.l, animationDelay: `${i}s` }}
          />
        ))}
      </div>

      <div className="relative z-10">
        {/* Sticky navbar */}
        <nav className="sticky top-0 z-50 backdrop-blur-md bg-[hsl(var(--her-bg))]/80 border-b border-[hsl(var(--her-border))]">
          <div className="container mx-auto px-4 h-14 flex items-center justify-between">
            <Link
              to="/"
              className="flex items-center gap-2 text-sm font-semibold text-[hsl(var(--her-maroon))] hover:text-[hsl(var(--her-pink-deep))] transition"
            >
              <ArrowLeft className="w-4 h-4" /> HerVision
            </Link>
            <div className="hidden md:flex items-center gap-6 text-sm text-[hsl(var(--her-maroon))]/75">
              <a href="#about" className="hover:text-[hsl(var(--her-maroon))]">
                About
              </a>
              <a
                href="#highlights"
                className="hover:text-[hsl(var(--her-maroon))]"
              >
                Highlights
              </a>
              <a href="#domain" className="hover:text-[hsl(var(--her-maroon))]">
                Domain
              </a>
              <a href="#rules" className="hover:text-[hsl(var(--her-maroon))]">
                Rules
              </a>
              <a
                href="#criteria"
                className="hover:text-[hsl(var(--her-maroon))]"
              >
                Criteria
              </a>
              <a href="#prizes" className="hover:text-[hsl(var(--her-maroon))]">
                Prizes
              </a>
              <a href="#team" className="hover:text-[hsl(var(--her-maroon))]">
                Team
              </a>
              <a
                href="#contact"
                className="hover:text-[hsl(var(--her-maroon))]"
              >
                Contact
              </a>
            </div>
            <Button
              asChild
              size="sm"
              className="bg-[hsl(var(--her-pink-deep))] hover:bg-[hsl(var(--her-maroon))] text-white border-0"
            >
              <a href={REGISTER_URL} target="_blank" rel="noopener noreferrer">
                Register
              </a>
            </Button>
          </div>
        </nav>

        <SiteHeader variant="her" />

        {/* Association block */}
        {/* <div className="container mx-auto px-4 -mt-2 flex flex-col items-center text-center animate-fade-in">
          <img
            src={herLogo}
            alt="HerVision logo"
            width={128}
            height={128}
            className="w-32 h-32 md:w-48 md:h-48 logo-circle-her"
          />
          <p className="mt-3 uppercase tracking-[0.35em] text-xs text-[hsl(var(--her-maroon))]/70">
            TechBiz Nexus Presents
          </p>
        </div> */}

        {/* Hero */}
        <section
          id="top"
          className="container mx-auto px-4 py-12 md:py-16 text-center animate-fade-in-up"
        >
          <h1 className="text-6xl md:text-8xl her-serif font-bold text-[hsl(var(--her-maroon))] mb-4">
            HerVision
          </h1>
          <p className="text-xl md:text-2xl italic text-[hsl(var(--her-maroon))]/80 mb-6">
            "Empowering Ideas, Inspiring Success"
          </p>
          <i className="max-w-2xl mx-auto text-[hsl(var(--her-maroon))]/75 text-base md:text-lg">
            A platform for women to solve real-world challenges with creativity
          </i>

          <div className="flex flex-wrap justify-center gap-3 mt-8 text-sm">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/70 backdrop-blur border border-[hsl(var(--her-border))] text-[hsl(var(--her-maroon))]">
              <Calendar className="w-4 h-4" /> 9th May 2026
            </span>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/70 backdrop-blur border border-[hsl(var(--her-border))] text-[hsl(var(--her-maroon))]">
              <Clock className="w-4 h-4" /> 9 AM – 4 PM
            </span>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/70 backdrop-blur border border-[hsl(var(--her-border))] text-[hsl(var(--her-maroon))]">
              <MapPin className="w-4 h-4" /> MIT Mysore Campus
            </span>
          </div>
          <p className="mt-3 text-xs uppercase tracking-widest text-[hsl(var(--her-maroon))]/60">
            One-Day Event
          </p>

          {/* Countdown */}
          <div className="grid grid-cols-4 gap-3 max-w-xl mx-auto mt-10">
            {[
              { v: c.d, l: "Days" },
              { v: c.h, l: "Hours" },
              { v: c.m, l: "Min" },
              { v: c.s, l: "Sec" },
            ].map((x) => (
              <div
                key={x.l}
                className="bg-white/80 backdrop-blur rounded-2xl py-4 border border-[hsl(var(--her-border))] shadow-[var(--shadow-her)]"
              >
                <div className="text-3xl md:text-4xl her-serif font-bold text-[hsl(var(--her-maroon))]">
                  {String(x.v).padStart(2, "0")}
                </div>
                <div className="text-[10px] md:text-xs uppercase tracking-widest text-[hsl(var(--her-maroon))]/70 mt-1">
                  {x.l}
                </div>
              </div>
            ))}
          </div>

          <Button
            asChild
            size="lg"
            className="mt-10 bg-[hsl(var(--her-pink-deep))] hover:bg-[hsl(var(--her-maroon))] text-white border-0 px-8 h-12 transition-all hover:shadow-[var(--shadow-her)] animate-glow"
          >
            <a href={REGISTER_URL} target="_blank" rel="noopener noreferrer">
              Register Now
            </a>
          </Button>
        </section>

        {/* About */}
        <section
          id="about"
          className="container mx-auto px-4 py-16 animate-slide-in-left"
        >
          <Title kicker="About" title="About HerVision" />
          <div className="max-w-3xl mx-auto text-center text-[hsl(var(--her-maroon))]/85 text-lg leading-relaxed space-y-4">
            <p>
              This event is a women-focused platform where ideas meet real-world
              challenges. Built around SDG 1, SDG 3, SDG 5, and SDG 8, it
              encourages participants to think beyond the obvious and come up
              with meaningful solutions. With a strong focus on women’s health,
              empowerment, and opportunities, the goal is to create ideas that
              are both practical and impactful.
            </p>
            <p>
              Whether technical or non-technical, every idea matters. At its
              core, the event is about confidence, creativity, and using ideas
              to make a difference.
            </p>
          </div>
        </section>

        {/* Poster */}
        <section className="container mx-auto px-4 py-10">
          <div className="max-w-md mx-auto animate-fade-in-up">
            <div className="rounded-3xl overflow-hidden border border-[hsl(var(--her-border))] shadow-[var(--shadow-her)] hover:scale-[1.02] transition-transform duration-500">
              <img
                src={herPoster}
                alt="HerVision official poster"
                className="w-full h-auto"
              />
            </div>
          </div>
        </section>

        {/* Highlights */}
        <section id="highlights" className="container mx-auto px-4 py-16">
          <Title title="EVENT HIGHLIGHTS" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
            {[
              {
                i: Sparkles,
                t: "Idea Pitching",
                d: "Share your boldest concepts on stage.",
              },
              {
                i: Users,
                t: "Individual or Team",
                d: "Up to 3 members per team.",
              },
              {
                i: Flower2,
                t: "Cross-Institution",
                d: "Open across colleges & organizations.",
              },
              {
                i: Trophy,
                t: "Product / Service / Business",
                d: "Any innovative idea is welcome.",
              },
              {
                i: Sparkles,
                t: "Innovation-Focused",
                d: "Originality and impact celebrated.",
              },
              {
                i: Users,
                t: "Open to All Women",
                d: "Students, professionals, entrepreneurs.",
              },
            ].map((h) => (
              <div
                key={h.t}
                className="bg-white/80 backdrop-blur border border-[hsl(var(--her-border))] rounded-2xl p-6 hover:-translate-y-1 hover:shadow-[var(--shadow-her)] transition-all animate-card-pop"
              >
                <div className="w-11 h-11 rounded-full bg-[hsl(var(--her-pink))] flex items-center justify-center mb-4">
                  <h.i className="w-5 h-5 text-[hsl(var(--her-maroon))]" />
                </div>
                <h3 className="font-semibold text-lg her-serif text-[hsl(var(--her-maroon))] mb-1">
                  {h.t}
                </h3>
                <p className="text-sm text-[hsl(var(--her-maroon))]/70">
                  {h.d}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Event Domain – SDGs */}
        <section id="domain" className="container mx-auto px-4 py-16">
          <Title kicker="Domain" title="Event Domain – SDGs" />
          <div className="max-w-3xl mx-auto text-center text-[hsl(var(--her-maroon))]/80 leading-relaxed space-y-4 mb-10">
            <p>
              This event is centered around selected United Nations Sustainable
              Development Goals (SDGs). Participants must choose one SDG and
              build an innovative solution addressing real-world challenges
              within that domain.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {["SDG 1", "SDG 3", "SDG 5", "SDG 8"].map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveDomain(tab)}
                className={`min-w-[10rem] rounded-full px-5 py-3 text-sm font-semibold transition ${
                  activeDomain === tab
                    ? "bg-[hsl(var(--her-pink-deep))] text-white shadow-[var(--shadow-her)]"
                    : "bg-white/80 text-[hsl(var(--her-maroon))] border border-[hsl(var(--her-border))]"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="max-w-4xl mx-auto bg-white/70 backdrop-blur border border-[hsl(var(--her-border))] rounded-3xl p-8 shadow-[var(--shadow-her)]">
            {activeDomain === "SDG 1" && (
              <div>
                <h3 className="text-2xl her-serif text-[hsl(var(--her-maroon))] mb-3">
                  SDG 1 – No Poverty
                </h3>
                <p className="text-[hsl(var(--her-maroon))]/85 leading-relaxed">
                  Focuses on reducing poverty and improving financial stability.
                  Participants can explore areas like livelihood opportunities,
                  financial inclusion, and sustainable income generation for
                  individuals and communities.
                </p>
              </div>
            )}
            {activeDomain === "SDG 3" && (
              <div>
                <h3 className="text-2xl her-serif text-[hsl(var(--her-maroon))] mb-3">
                  SDG 3 – Good Health and Well-being
                </h3>
                <p className="text-[hsl(var(--her-maroon))]/85 leading-relaxed">
                  Focuses on ensuring healthy lives with special attention to
                  women’s health and well-being. Participants can explore areas
                  such as menstrual health, maternal care, mental health,
                  nutrition, and access to affordable healthcare for women.
                </p>
              </div>
            )}
            {activeDomain === "SDG 5" && (
              <div>
                <h3 className="text-2xl her-serif text-[hsl(var(--her-maroon))] mb-3">
                  SDG 5 – Gender Equality
                </h3>
                <p className="text-[hsl(var(--her-maroon))]/85 leading-relaxed">
                  Focuses on empowering women and ensuring equal opportunities.
                  Ideas can address safety, education, financial independence,
                  and reducing gender-based barriers.
                </p>
              </div>
            )}
            {activeDomain === "SDG 8" && (
              <div>
                <h3 className="text-2xl her-serif text-[hsl(var(--her-maroon))] mb-3">
                  SDG 8 – Decent Work and Economic Growth
                </h3>
                <p className="text-[hsl(var(--her-maroon))]/85 leading-relaxed">
                  Promotes inclusive economic growth and decent employment.
                  Participants can focus on job creation, skill development,
                  entrepreneurship, and improving working conditions, especially
                  for women.
                </p>
              </div>
            )}
          </div>
        </section>

        {/* Rules & Guidelines */}
        <section id="rules" className="container mx-auto px-4 py-16">
          <Title kicker="Guidelines" title="Rules & Guidelines" />
          <div className="max-w-3xl mx-auto bg-white/70 backdrop-blur border border-[hsl(var(--her-border))] rounded-3xl p-6 md:p-10 shadow-[var(--shadow-her)]">
            <ul className="space-y-3 text-[hsl(var(--her-maroon))]/85">
              {[
                "This is a women-only event, open exclusively to female participants.",
                "Participants can register in teams of 2 to 3 members.",
                "Each team will choose one SDG from SDG 1, SDG 3, SDG 5, or SDG 8.",
                "Teams are expected to identify a relevant real-world problem within their selected SDG.",
                "A creative and practical solution should be proposed (technical or non-technical).",
                "Participants are encouraged to present original and innovative ideas.",
                "Presentations must be prepared in PPT format, using the provided template.",
                "The presentation should include 6 slides (excluding the introductory slide).",
                "Each team will have 6 minutes to present and 2 minutes for Q&A.",
                "The registration fee is ₹150 per participant.",
                "Ideas should remain aligned with the chosen SDG for effective evaluation.",
                "The judges’ decision will be final.",
              ].map((r, i) => (
                <li key={i} className="flex gap-3">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[hsl(var(--her-pink-deep))] flex-shrink-0" />
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Presentation Criteria */}
        <section id="criteria" className="container mx-auto px-4 py-16">
          <Title kicker="Evaluation" title="Presentation Criteria" />
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="bg-white/70 backdrop-blur border border-[hsl(var(--her-border))] rounded-3xl p-6 md:p-10 shadow-[var(--shadow-her)]">
              <p className="text-[hsl(var(--her-maroon))]/85 leading-relaxed">
                The first slide (team details) will be provided and does not
                count in the total slide limit.
              </p>
              <p className="mt-4 text-[hsl(var(--her-maroon))]/85 leading-relaxed">
                The presentation should include 6 content slides, following the
                given template.
              </p>
            </div>
            <div className="grid gap-4">
              {[
                {
                  title: "Slide 1 – SDG & Introduction",
                  description:
                    "Briefly introduce the chosen SDG and highlight the key issues or challenges related to it.",
                },
                {
                  title: "Slide 2 – Problem Statement",
                  description:
                    "Clearly define the specific problem being addressed, with proper context and relevance.",
                },
                {
                  title: "Slide 3 – Proposed Solution",
                  description:
                    "Present a well-structured solution and explain how it effectively addresses the problem.",
                },
                {
                  title: "Slide 4 – Market Study",
                  description:
                    "Provide insights into the target audience, need for the solution, and any existing gaps.",
                },
                {
                  title: "Slide 5 – Value Proposition",
                  description:
                    "Highlight what makes the solution unique and the key benefits it offers.",
                },
                {
                  title: "Slide 6 – Conclusion & References",
                  description:
                    "Summarize the idea and include any references or sources used.",
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className="bg-white/80 backdrop-blur border border-[hsl(var(--her-border))] rounded-xl px-5 py-5 shadow-[var(--shadow-her)]"
                >
                  <h4 className="text-lg her-serif text-[hsl(var(--her-maroon))] mb-2">
                    {item.title}
                  </h4>
                  <p className="text-[hsl(var(--her-maroon))]/85">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Prizes */}
        <section id="prizes" className="container mx-auto px-4 py-16">
          <Title kicker="Rewards" title="Prizes" />
          <div className="grid md:grid-cols-3 gap-5 max-w-4xl mx-auto">
            {[
              { t: "Exciting Rewards", d: "Curated for our top pitches." },
              {
                t: "Recognition & Certificates",
                d: "For all participants and finalists.",
              },
              {
                t: "Opportunities for Growth",
                d: "Mentorship & networking pathways.",
              },
            ].map((p) => (
              <div
                key={p.t}
                className="bg-white/80 backdrop-blur border border-[hsl(var(--her-border))] rounded-2xl p-6 text-center hover:-translate-y-1 transition-all shadow-[var(--shadow-her)]"
              >
                <Trophy className="w-9 h-9 mx-auto mb-3 text-[hsl(var(--her-pink-deep))]" />
                <h3 className="her-serif text-xl text-[hsl(var(--her-maroon))] mb-1">
                  {p.t}
                </h3>
                <p className="text-sm text-[hsl(var(--her-maroon))]/75">
                  {p.d}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Organizing Team */}
        <section id="team" className="container mx-auto px-4 py-16">
          <Title kicker="Leadership" title="Organizing Team" />
          <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-5 mb-8">
            <div className="bg-white/80 backdrop-blur border border-[hsl(var(--her-border))] rounded-2xl p-6 text-center shadow-[var(--shadow-her)]">
              <p className="text-xs uppercase tracking-widest text-[hsl(var(--her-pink-deep))] mb-1">
                Chief Patron
              </p>
              <h4 className="her-serif text-2xl text-[hsl(var(--her-maroon))]">
                Dr. Murali S
              </h4>
            </div>
            <div className="bg-white/80 backdrop-blur border border-[hsl(var(--her-border))] rounded-2xl p-6 text-center shadow-[var(--shadow-her)]">
              <p className="text-xs uppercase tracking-widest text-[hsl(var(--her-pink-deep))] mb-1">
                Convener
              </p>
              <h4 className="her-serif text-2xl text-[hsl(var(--her-maroon))]">
                Dr. Honnaraju B
              </h4>
            </div>
          </div>
          <p className="text-center text-xs uppercase tracking-[0.3em] text-[hsl(var(--her-maroon))]/70 mb-6">
            Student Coordinators
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-5xl mx-auto">
            {[
              {
                name: "Likhitha D H",
                role: "Student Coordinator",
                contact: "+91 6361708554",
                image: likhithaDH,
              },
              {
                name: "Srividhya G M",
                role: "Student Coordinator",
                contact: "+91 7483382679",
                image: srividhyaGM,
              },
              {
                name: "Nimisha E",
                role: "Student Coordinator",
                contact: "+91 6363087154",
                image: nimishaE,
              },
              {
                name: "Chethana G T",
                role: "Student Coordinator",
                contact: "+91 9148990161",
                image: chetana,
              },
            ].map((c) => (
              <div
                key={c.name}
                className="bg-white/80 backdrop-blur border border-[hsl(var(--her-border))] rounded-2xl p-5 text-center"
              >
                {c.image ? (
                  <img
                    src={c.image}
                    alt={c.name}
                    className="w-20 h-20 mx-auto rounded-full object-cover mb-3"
                  />
                ) : (
                  <div className="w-20 h-20 mx-auto rounded-full bg-[hsl(var(--her-pink))]/10 border border-[hsl(var(--her-pink-deep))] mb-3 flex items-center justify-center text-[hsl(var(--her-maroon))]/60">
                    Photo coming soon
                  </div>
                )}
                <h4 className="her-serif text-[hsl(var(--her-maroon))]">
                  {c.name}
                </h4>
                <p className="text-xs text-[hsl(var(--her-maroon))]/70">
                  {c.role}
                </p>
                <p className="text-xs text-[hsl(var(--her-maroon))]/75 mt-2">
                  {c.contact}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* In Association With */}
        {/* <section className="container mx-auto px-4 py-16">
          <Title kicker="Partners" title="In Association With" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5 max-w-4xl mx-auto">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="bg-white/70 border border-[hsl(var(--her-border))] rounded-xl aspect-[3/2] flex items-center justify-center text-[hsl(var(--her-maroon))]/60 text-sm">
                Partner {i}
              </div>
            ))}
          </div>
        </section> */}

        {/* Final Registration */}
        <section
          id="register"
          className="container mx-auto px-4 py-20 text-center"
        >
          <div className="max-w-2xl mx-auto bg-white/80 backdrop-blur border border-[hsl(var(--her-border))] rounded-3xl p-10 shadow-[var(--shadow-her)]">
            <Flower2 className="w-10 h-10 mx-auto mb-3 text-[hsl(var(--her-pink-deep))]" />
            <h3 className="her-serif text-3xl md:text-4xl text-[hsl(var(--her-maroon))] mb-3">
              Ready to share your vision?
            </h3>
            <p className="text-[hsl(var(--her-maroon))]/75 mb-6">
              Register today and step into a stage built for inspiring ideas.
            </p>
            <Button
              asChild
              size="lg"
              className="bg-[hsl(var(--her-pink-deep))] hover:bg-[hsl(var(--her-maroon))] text-white border-0 px-8 h-12 transition-all"
            >
              <a href={REGISTER_URL} target="_blank" rel="noopener noreferrer">
                Register Now
              </a>
            </Button>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="container mx-auto px-4 py-16">
          <Title kicker="Get in Touch" title="Contact" />
          <div className="grid md:grid-cols-3 gap-5 max-w-4xl mx-auto">
            <a
              href="mailto:csbs.mitm@gmail.com"
              className="bg-white/80 backdrop-blur border border-[hsl(var(--her-border))] rounded-2xl p-6 text-center hover:-translate-y-1 transition-all shadow-[var(--shadow-her)]"
            >
              <Mail className="w-7 h-7 mx-auto mb-3 text-[hsl(var(--her-pink-deep))]" />
              <h4 className="her-serif text-lg text-[hsl(var(--her-maroon))] mb-1">
                Email
              </h4>
              <p className="text-sm text-[hsl(var(--her-maroon))]/75">
                csbs.mitm@gmail.com
              </p>
            </a>
            <a
              href="tel:+916361708554"
              className="bg-white/80 backdrop-blur border border-[hsl(var(--her-border))] rounded-2xl p-6 text-center hover:-translate-y-1 transition-all shadow-[var(--shadow-her)]"
            >
              <Phone className="w-7 h-7 mx-auto mb-3 text-[hsl(var(--her-pink-deep))]" />
              <h4 className="her-serif text-lg text-[hsl(var(--her-maroon))] mb-1">
                Phone
              </h4>
              <p className="text-sm text-[hsl(var(--her-maroon))]/75">
                +91 6361708554
              </p>
            </a>
            <div className="bg-white/80 backdrop-blur border border-[hsl(var(--her-border))] rounded-2xl p-6 text-center shadow-[var(--shadow-her)]">
              <Sparkles className="w-7 h-7 mx-auto mb-3 text-[hsl(var(--her-pink-deep))]" />
              <h4 className="her-serif text-lg text-[hsl(var(--her-maroon))] mb-3">
                Social
              </h4>
              <div className="flex justify-center gap-3">
                <a
                  href="https://www.instagram.com/csbs_fam?igsh=Mnh5OHZsZWJnbnlj"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[hsl(var(--her-pink-deep))]"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a
                  href="https://www.linkedin.com/company/csbs-mitm/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[hsl(var(--her-pink-deep))]"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </section>

        <footer className="border-t border-[hsl(var(--her-border))] py-6 text-center text-[hsl(var(--her-maroon))]/70 text-sm">
          © 2026 TechBiz Nexus · Department of CS &amp; BS · MIT Mysore
        </footer>
      </div>
    </div>
  );
};

export default HerVision;
