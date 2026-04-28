import mitLogo from "@/assets/mit-logo.png";
import csbsLogo from "@/assets/csbs-logo.png";
import { Link } from "react-router-dom";

interface Props {
  variant?: "landing" | "vib" | "her";
}

export const SiteHeader = ({ variant = "landing" }: Props) => {
  const text =
    variant === "her"
      ? "text-[hsl(var(--her-maroon))]"
      : variant === "vib"
      ? "text-[hsl(var(--vib-fg))]"
      : "text-[hsl(var(--landing-fg))]";
  const sub =
    variant === "her"
      ? "text-[hsl(var(--her-maroon))]/70"
      : "text-white/60";
  const logoClass =
    variant === "her"
      ? "logo-circle-her"
      : variant === "vib"
      ? "logo-circle-vib"
      : "logo-circle-landing";

  const logoSize = "w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 lg:w-28 lg:h-28";

  return (
    <header className="w-full px-4 sm:px-6 md:px-10 py-5 flex items-center justify-center gap-4 sm:gap-6 md:gap-8 animate-fade-in">
      <Link to="/" className="hover-scale flex-shrink-0">
        <img
          src={mitLogo}
          alt="MIT Mysore logo"
          width={112}
          height={112}
          className={`${logoSize} ${logoClass}`}
        />
      </Link>
      <div className={`text-center ${text}`}>
        <h1 className="text-base sm:text-xl md:text-2xl lg:text-3xl font-bold leading-tight her-serif tracking-wide">
          Maharaja Institute of Technology Mysore
        </h1>
        <p className={`text-xs sm:text-base md:text-lg font-medium mt-1 ${sub}`}>
          Department of Computer Science &amp; Business System
        </p>
      </div>
      <div className="hover-scale flex-shrink-0">
        <img
          src={csbsLogo}
          alt="CS & BS Department logo"
          width={112}
          height={112}
          className={`${logoSize} ${logoClass}`}
        />
      </div>
    </header>
  );
};
