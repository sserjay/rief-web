import Link from "next/link";

interface Props {
  iconOnly?: boolean;
}

export default function Logo({ iconOnly = false }: Props) {
  return (
    <Link href="/" aria-label="Rief home" className="inline-flex items-center">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox={iconOnly ? "0 0 1024 1024" : "0 0 190 56"}
        className="h-8"
        fill="none"
        role="img"
        aria-label="Rief"
      >
        <g
          transform={
            iconOnly ? "translate(0 0) scale(1)" : "translate(0 4) scale(0.05)"
          }
        >
          {/* Upper wave */}
          <path
            d="
              M35 469
              L43 475 104 414 144 387 192 366
              274 347 662 347 686 368 686 424
              673 456 633 496 604 507 564 507
              559 512 606 547 694 589 739 597
              777 594 811 584 867 552 923 488
              955 414 960 376 958 310 942 257
              896 185 843 140 761 103 689 92
              213 95 146 121 117 148 90 185
              69 233 53 294 Z
            "
            fill="#00B886"
          />

          {/* Lower wave */}
          <path
            d="
              M0 810
              L13 818 64 788 125 770 170 765
              253 770 388 812 497 866 620 913
              737 929 838 908 907 871 944 842
              987 796 1013 757 1021 730
              894 730 835 719 769 698 644 640
              418 496 364 469 311 454 253 451
              207 459 149 488 106 525 80 560
              32 656 11 738 Z
            "
            fill="#00B886"
          />
        </g>

        {!iconOnly && (
          <text
            x="65"
            y="44"
            fill="currentColor"
            fontSize="42"
            fontWeight="800"
            fontFamily="Bricolage Grotesque"
          >
            Rief
          </text>
        )}
      </svg>
    </Link>
  );
}
