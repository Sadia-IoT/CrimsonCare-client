export function BloodDropArtwork() {
  return (
    <div aria-hidden="true" className="hero-artwork">
      <div className="artwork-card">
        <div className="artwork-card-topline">
          <span className="artwork-brand-symbol">+</span>
          <span>THE GIFT OF GIVING</span>
        </div>
        <svg className="community-illustration" fill="none" viewBox="0 0 460 460">
          <defs>
            <linearGradient id="crimson-drop" x1="178" x2="302" y1="100" y2="346" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FF8792" />
              <stop offset=".48" stopColor="#F04455" />
              <stop offset="1" stopColor="#B91F30" />
            </linearGradient>
            <linearGradient id="drop-shine" x1="190" x2="274" y1="134" y2="292" gradientUnits="userSpaceOnUse">
              <stop stopColor="white" stopOpacity=".68" />
              <stop offset="1" stopColor="white" stopOpacity="0" />
            </linearGradient>
            <radialGradient id="artwork-glow" cx="0" cy="0" r="1" gradientTransform="matrix(0 164 -164 0 230 216)" gradientUnits="userSpaceOnUse">
              <stop stopColor="#F04455" stopOpacity=".35" />
              <stop offset="1" stopColor="#F04455" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="230" cy="219" r="164" fill="url(#artwork-glow)" />
          <circle cx="230" cy="219" r="144" stroke="white" strokeOpacity=".12" />
          <circle cx="230" cy="219" r="121" stroke="white" strokeDasharray="1 9" strokeLinecap="round" strokeOpacity=".26" />
          <path
            d="M230 91c-34 50-72 94-72 151a72 72 0 1 0 144 0c0-57-38-101-72-151Z"
            fill="url(#crimson-drop)"
          />
          <path
            d="M201 211c4-20 13-38 27-55"
            stroke="url(#drop-shine)"
            strokeLinecap="round"
            strokeWidth="9"
          />
          <path
            d="M230 207c-13 16-20 28-20 39a20 20 0 0 0 40 0c0-11-7-23-20-39Z"
            fill="#FFF8F8"
          />
          <path d="M230 216c-8 10-13 18-13 25a13 13 0 0 0 26 0c0-7-5-15-13-25Z" fill="#D72638" />
          <path d="M230 157v22m-11-11h22" stroke="white" strokeLinecap="round" strokeWidth="3" />
          <path d="M103 304c40 36 83 54 127 54s87-18 127-54" stroke="white" strokeLinecap="round" strokeOpacity=".72" strokeWidth="2" />
          <circle cx="103" cy="304" r="4" fill="#FF8792" />
          <circle cx="357" cy="304" r="4" fill="#FF8792" />
        </svg>
        <div className="artwork-note">
          <span className="artwork-note-mark">+</span>
          <span>One drop can become<br /><strong>someone’s tomorrow.</strong></span>
        </div>
      </div>
    </div>
  );
}
