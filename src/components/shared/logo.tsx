import Link from "next/link";

interface Props {
  iconOnly?: boolean;
  className?: string;
}

export default function Logo({ iconOnly = false, className = "h-8" }: Props) {
  return (
    <Link href="/" aria-label="Rief home" className="inline-flex items-center">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox={iconOnly ? "0 0 1024 1024" : "0 0 190 56"}
        className={className}
        fill="none"
        role="img"
        aria-label="RIEF"
      >
        <g transform={iconOnly ? undefined : "translate(0 0) scale(0.0547)"}>
          <path
            d="M80 500 C80 260 280 65 540 65 C780 65 970 230 970 450 C920 380 845 345 735 345 C615 345 535 420 535 530 C535 600 570 650 635 680 C545 730 435 700 350 625 L350 930 C350 960 330 975 305 975 L125 975 C95 975 80 955 80 925 Z"
            fill="#00B886"
          />
          <path
            d="M415 865 C470 800 560 765 650 765 C745 765 790 830 850 840 C900 850 910 800 950 800 C990 800 1010 835 1005 870 C995 925 930 955 875 955 C790 955 740 900 665 890 C590 880 540 900 495 940 C455 975 410 930 415 890 Z"
            fill="#00B886"
          />
        </g>

        {!iconOnly && (
          <text
            x="65"
            y="44"
            fill="currentColor"
            fontSize="36"
            fontWeight="800"
            letterSpacing="2.5"
          >
            RIEF
          </text>
        )}
      </svg>
    </Link>
  );
}
