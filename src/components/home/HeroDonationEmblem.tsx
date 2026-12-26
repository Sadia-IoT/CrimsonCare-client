export function HeroDonationEmblem() {
  return (
    <div className="hero-artwork">
      <figure className="hero-emblem-frame">
        <span className="hero-emblem-tag">
          <span aria-hidden="true" className="hero-emblem-tag-mark">
            +
          </span>
          Every drop counts
        </span>
        <svg
          aria-labelledby="hero-emblem-title hero-emblem-desc"
          className="hero-emblem-svg"
          role="img"
          viewBox="0 0 520 440"
        >
          <title id="hero-emblem-title">Animated CrimsonCare blood drop emblem</title>
          <desc id="hero-emblem-desc">
            A soft ruby blood drop with a gentle heartbeat line and heart inside,
            resting within calm concentric rings surrounded by a few drifting
            blood cells.
          </desc>
          <defs>
            <radialGradient cx="50%" cy="46%" id="emblem-glow" r="52%">
              <stop offset="0" stopColor="var(--emblem-glow-strong)" stopOpacity="0.42" />
              <stop offset="0.55" stopColor="var(--emblem-glow-soft)" stopOpacity="0.16" />
              <stop offset="1" stopColor="var(--emblem-glow-soft)" stopOpacity="0" />
            </radialGradient>
            <radialGradient cx="36%" cy="26%" id="emblem-drop-body" r="80%">
              <stop offset="0" stopColor="#ffeef0" />
              <stop offset="0.16" stopColor="#f8b6bf" />
              <stop offset="0.46" stopColor="#e9798a" />
              <stop offset="0.78" stopColor="#cf566a" />
              <stop offset="1" stopColor="#a63a50" />
            </radialGradient>
            <linearGradient
              gradientUnits="userSpaceOnUse"
              id="emblem-drop-rim"
              x1="212"
              x2="314"
              y1="140"
              y2="300"
            >
              <stop stopColor="#ffffff" stopOpacity="0.72" />
              <stop offset="0.5" stopColor="#ffd6dc" stopOpacity="0.18" />
              <stop offset="1" stopColor="#ffc2cb" stopOpacity="0.55" />
            </linearGradient>
            <linearGradient
              gradientUnits="userSpaceOnUse"
              id="emblem-heart-stroke"
              x1="140"
              x2="380"
              y1="100"
              y2="330"
            >
              <stop stopColor="var(--emblem-line-strong)" stopOpacity="0.72" />
              <stop offset="1" stopColor="var(--emblem-line-soft)" stopOpacity="0.65" />
            </linearGradient>
            <radialGradient cx="38%" cy="34%" id="emblem-cell" r="72%">
              <stop offset="0" stopColor="#f7b3bd" />
              <stop offset="0.6" stopColor="#d97f90" />
              <stop offset="1" stopColor="#b05a6c" />
            </radialGradient>
            <linearGradient
              gradientUnits="userSpaceOnUse"
              id="emblem-sheen"
              x1="232"
              x2="278"
              y1="140"
              y2="222"
            >
              <stop stopColor="#ffffff" stopOpacity="0.75" />
              <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
            </linearGradient>
            <filter
              height="170%"
              id="emblem-soft-blur"
              width="170%"
              x="-35%"
              y="-35%"
            >
              <feGaussianBlur stdDeviation="12" />
            </filter>
            <filter
              height="160%"
              id="emblem-card-shadow"
              width="160%"
              x="-30%"
              y="-30%"
            >
              <feGaussianBlur stdDeviation="14" />
            </filter>
          </defs>

          <circle cx="260" cy="208" fill="url(#emblem-glow)" r="228" />

          <circle
            className="emblem-ring-soft"
            cx="260"
            cy="208"
            fill="none"
            r="150"
            stroke="url(#emblem-heart-stroke)"
            strokeOpacity="0.5"
            strokeWidth="1.6"
          />
          <circle
            className="emblem-ring-dotted"
            cx="260"
            cy="208"
            fill="none"
            r="176"
            stroke="var(--emblem-line-soft)"
            strokeDasharray="2 12"
            strokeLinecap="round"
            strokeOpacity="0.5"
            strokeWidth="1.8"
          />
          <circle
            className="emblem-pulse-ring"
            cx="260"
            cy="208"
            fill="none"
            r="118"
            stroke="var(--emblem-line-soft)"
            strokeWidth="1.6"
          />

          <g className="emblem-heart">
            <path
              d="M260 122C244 98 218 80 188 80C138 80 102 116 102 166C102 240 176 298 260 362C344 298 418 240 418 166C418 116 382 80 332 80C302 80 276 98 260 122Z"
              fill="var(--emblem-glow-soft)"
              fillOpacity="0.1"
              filter="url(#emblem-soft-blur)"
            />
            <path
              d="M260 122C244 98 218 80 188 80C138 80 102 116 102 166C102 240 176 298 260 362C344 298 418 240 418 166C418 116 382 80 332 80C302 80 276 98 260 122Z"
              fill="none"
              stroke="url(#emblem-heart-stroke)"
              strokeWidth="1.8"
            />
          </g>

          <path
            className="emblem-ecg"
            d="M4 226h100l14-2 9-18 15 40 17-64 17 50 11-24 9 18h309"
            fill="none"
            stroke="var(--emblem-line-strong)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeOpacity="0.65"
            strokeWidth="2"
          />

          {/* Drifting blood cells — kept low and sparse for a calm feel */}
          <g transform="translate(104 312) rotate(-22)">
            <g className="emblem-cell emblem-cell-1">
              <ellipse
                fill="url(#emblem-cell)"
                fillOpacity="0.55"
                rx="21"
                ry="13"
              />
              <ellipse fill="#8a3f50" fillOpacity="0.3" rx="11" ry="6" />
              <path
                d="M-13 -5C-7 -10 5 -11 11 -7"
                fill="none"
                stroke="#ffeef0"
                strokeLinecap="round"
                strokeOpacity="0.45"
                strokeWidth="1.8"
              />
            </g>
          </g>
          <g transform="translate(420 276) rotate(18)">
            <g className="emblem-cell emblem-cell-2">
              <ellipse
                fill="url(#emblem-cell)"
                fillOpacity="0.42"
                rx="17"
                ry="11"
              />
              <ellipse fill="#8a3f50" fillOpacity="0.24" rx="9" ry="5" />
              <path
                d="M-10 -4C-5 -8 4 -8 8 -5"
                fill="none"
                stroke="#ffeef0"
                strokeLinecap="round"
                strokeOpacity="0.4"
                strokeWidth="1.6"
              />
            </g>
          </g>

          {/* Glossy drop */}
          <path
            d="M260 106C242 138 205 186 205 238C205 278 229 306 260 306C291 306 315 278 315 238C315 186 278 138 260 106Z"
            fill="var(--emblem-drop-shadow)"
            fillOpacity="0.3"
            filter="url(#emblem-card-shadow)"
          />
          <g className="emblem-drop">
            <path
              d="M260 106C242 138 205 186 205 238C205 278 229 306 260 306C291 306 315 278 315 238C315 186 278 138 260 106Z"
              fill="url(#emblem-drop-body)"
              stroke="url(#emblem-drop-rim)"
              strokeWidth="1.6"
            />
            <path
              d="M219 226C221 201 235 172 253 134"
              fill="none"
              stroke="url(#emblem-sheen)"
              strokeLinecap="round"
              strokeWidth="8"
            />
            <ellipse
              cx="232"
              cy="177"
              fill="#ffffff"
              fillOpacity="0.45"
              rx="5"
              ry="10"
              transform="rotate(-30 232 177)"
            />
            <path
              d="M228 278C242 293 266 299 287 289"
              fill="none"
              stroke="#ffd6dc"
              strokeLinecap="round"
              strokeOpacity="0.35"
              strokeWidth="4"
            />
            <g className="emblem-drop-heart">
              <path
                d="M260 276C244 262 228 247 228 229C228 215 238 205 250 205C256 205 259 209 260 213C261 209 264 205 270 205C282 205 292 215 292 229C292 247 276 262 260 276Z"
                fill="#ffffff"
                fillOpacity="0.1"
                stroke="#ffffff"
                strokeLinejoin="round"
                strokeOpacity="0.88"
                strokeWidth="3"
              />
              <path
                className="emblem-heartbeat-line"
                d="M212 234H239l7-13 11 27 9-22 6 8h36"
                fill="none"
                stroke="#ffffff"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeOpacity="0.95"
                strokeWidth="3.2"
              />
            </g>
          </g>

          {/* Soft drifting sparks */}
          <g className="emblem-sparks">
            <circle
              className="emblem-spark emblem-spark-1"
              cx="128"
              cy="122"
              fill="var(--emblem-line-strong)"
              r="3.4"
            />
            <circle
              className="emblem-spark emblem-spark-2"
              cx="412"
              cy="152"
              fill="#ffffff"
              fillOpacity="0.65"
              r="2.6"
            />
            <circle
              className="emblem-spark emblem-spark-3"
              cx="374"
              cy="336"
              fill="var(--emblem-line-soft)"
              r="3.8"
            />
            <circle
              className="emblem-spark emblem-spark-4"
              cx="150"
              cy="250"
              fill="#ffffff"
              fillOpacity="0.55"
              r="2.2"
            />
          </g>
        </svg>
        <figcaption className="hero-emblem-caption">
          <span aria-hidden="true" className="hero-emblem-caption-mark">
            +
          </span>
          <span>
            One drop can become
            <strong>someone&rsquo;s tomorrow.</strong>
          </span>
        </figcaption>
      </figure>
    </div>
  );
}
