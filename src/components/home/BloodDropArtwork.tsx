export function BloodDropArtwork() {
  return (
    <div aria-hidden="true" className="hero-artwork">
      <div className="artwork-ring artwork-ring-one" />
      <div className="artwork-ring artwork-ring-two" />
      <svg className="drop-illustration" fill="none" viewBox="0 0 420 450">
        <path
          d="M211 31c-46 67-99 129-99 207a99 99 0 1 0 198 0c0-78-53-140-99-207Z"
          fill="var(--drop-fill)"
        />
        <path
          d="M211 31c-46 67-99 129-99 207a99 99 0 1 0 198 0c0-78-53-140-99-207Z"
          stroke="var(--accent)"
          strokeWidth="2"
        />
        <path
          d="M158 235c5-32 19-62 42-89"
          stroke="white"
          strokeLinecap="round"
          strokeOpacity=".76"
          strokeWidth="9"
        />
        <path
          d="M211 168c-15 19-24 34-24 48a24 24 0 0 0 48 0c0-14-9-29-24-48Z"
          fill="white"
          fillOpacity=".97"
        />
        <path
          d="M211 176c-9 12-15 22-15 31a15 15 0 0 0 30 0c0-9-6-19-15-31Z"
          fill="var(--primary)"
        />
        <path
          d="M61 346h91l22-34 34 56 26-39 20 17h106"
          stroke="var(--primary)"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="5"
        />
        <circle cx="211" cy="238" r="141" stroke="var(--accent)" strokeOpacity=".16" />
        <circle cx="211" cy="238" r="174" stroke="var(--accent)" strokeDasharray="3 9" strokeOpacity=".28" />
      </svg>
      <span className="artwork-caption">One generous moment</span>
    </div>
  );
}
