import { ArrowRight } from "lucide-react";
import Link from "next/link";

function RouteMap() {
  return (
    <svg className="illustration map" viewBox="0 -100 260 460" aria-hidden="true">
      <defs>
        <pattern
          id="blocks"
          width="84"
          height="74"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(-27)"
        >
          <path
            d="M0 0H84V74H0Z M38 0V74 M38 32H84 M0 51H38"
            stroke="currentColor"
            fill="none"
            strokeWidth="3"
          />
          <path d="M4 4H34V47H4Z M42 36H80V70H42Z" fill="currentColor" opacity=".35" />
        </pattern>
        <pattern id="roads" width="260" height="260" patternUnits="userSpaceOnUse">
          <path fill="url(#blocks)" d="M0 -100H260V360H0Z" />
          <path
            d="M-40 164L216 34Q230 26 261 27M-20 240L260 99M26 -10L185 289M150 -10L270 215"
            stroke="currentColor"
            strokeWidth="7"
            fill="none"
          />
        </pattern>
      </defs>
      <path d="M0 -100H260V360H0Z" fill="url(#roads)" />
      <path
        d="M248 -100L237 -8C234 108 129 43 143 153S267 224 213 285L160 366"
        fill="none"
        stroke="var(--river)"
        strokeWidth="14"
      />
      <path
        d="M45 194L95 169L183 125L204 78"
        stroke="var(--ink)"
        strokeWidth="2"
        strokeDasharray="3 5"
        opacity=".46"
        fill="none"
      />
      <path
        d="M45 194L95 169Q103 165 99 157L78 117Q74 109 82 105L128 82Q136 78 140 86L160 125Q164 134 173 129L217 107Q223 104 219 97L208 76"
        fill="none"
        stroke="var(--ink)"
        strokeWidth="4"
        strokeLinecap="round"
      />
      {[
        [45, 194],
        [88, 136],
        [116, 88],
        [185, 123],
      ].map(([x, y]) => (
        <circle
          key={x}
          cx={x}
          cy={y}
          r="6"
          fill="var(--card)"
          stroke="var(--ink)"
          strokeWidth="3"
        />
      ))}
      <ellipse cx="208" cy="78" rx="14" ry="5" fill="var(--ink)" opacity=".22" />
      <path
        d="M208 80C204 74 189 60 189 48A19 19 0 1 1 227 48C227 60 212 74 208 80Z"
        fill="var(--ink)"
      />
      <circle cx="208" cy="48" r="7" fill="var(--card)" />
    </svg>
  );
}

function Packing() {
  return (
    <svg className="illustration bins" viewBox="0 -100 260 460" aria-hidden="true">
      <defs>
        <pattern id="grid" width="64" height="32" patternUnits="userSpaceOnUse">
          <path d="M0 0L64 32M0 32L64 0" stroke="currentColor" strokeWidth=".85" />
        </pattern>
        <g id="parcel" stroke="var(--ink)" strokeWidth="1.45" strokeLinejoin="round">
          <path d="M0 0L36 -18L72 0V39L36 57L0 39Z" fill="var(--front)" />
          <path d="M36 18L72 0V39L36 57Z" fill="var(--side)" />
          <path d="M0 0L36 -18L72 0L36 18Z" fill="var(--top)" />
          <path d="M14 -7L50 11V24L58 20V7L22 -11Z" fill="var(--tape)" strokeWidth=".9" />
          <path d="M6 26L16 31M6 30L12 33" fill="none" />
        </g>
      </defs>
      <path d="M0 -100H260V360H0Z" fill="url(#grid)" />
      <path d="M36 168L128 121L258 174L158 225Z" fill="var(--side)" opacity=".48" />
      <g>
        <use href="#parcel" x="98" y="88" />
        <use href="#parcel" x="53" y="111" />
        <use href="#parcel" x="143" y="111" />
        <use href="#parcel" x="98" y="134" />
        <use href="#parcel" x="98" y="42" />
        <use href="#parcel" x="53" y="65" />
        <use href="#parcel" x="143" y="65" />
      </g>
      <path
        d="M98 88L134 70L170 88L134 106Z M98 88V127L134 145L170 127V88M134 106V145"
        fill="none"
        stroke="var(--ink)"
        strokeDasharray="4 4"
        strokeWidth="1.6"
      />
    </svg>
  );
}

export default function Work() {
  return (
    <section id="work">
      <h2>Selected work</h2>
      <div className="cases">
        <Link href="/writing/route-optimization" className="case routing">
          <RouteMap />
          <h3>Route planning</h3>
          <p>
            <strong>12%</strong> less distance traveled
          </p>
          <span>
            Read case study <ArrowRight />
          </span>
        </Link>
        <Link href="/writing/ddd-scaling" className="case packing">
          <Packing />
          <h3>Shared delivery bins</h3>
          <p>
            <strong>~17%</strong> more delivery capacity
          </p>
          <span>
            Read case study <ArrowRight />
          </span>
        </Link>
      </div>
    </section>
  );
}
