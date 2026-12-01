import { logoArabic, logoEnglish } from "./artwork";

type LogoProps = {
  language?: "en" | "ar";
  /** Which background the logo sits on. */
  surface?: "dark" | "light";
  /** Set the size with a height class, for example "h-12". */
  className?: string;
};

export default function Logo({
  language = "en",
  surface = "dark",
  className = "h-12",
}: LogoProps) {
  const art = language === "ar" ? logoArabic : logoEnglish;

  return (
    <svg
      viewBox={`0 0 ${art.width} ${art.height}`}
      role="img"
      aria-label={language === "ar" ? "نكس أوميغا" : "Nexomega"}
      className={`w-auto ${className}`}
    >
      <g className="fill-lime">
        {art.mark.map((d, i) => (
          <path key={i} d={d} />
        ))}
      </g>
      <g className={surface === "dark" ? "fill-mint" : "fill-forest"}>
        {art.wordmark.map((d, i) => (
          <path key={i} d={d} />
        ))}
      </g>
    </svg>
  );
}
