export function ProcessPoster({ hidden }: { hidden: boolean }) {
  return (
    <svg
      className={hidden ? "process-poster is-hidden" : "process-poster"}
      viewBox="0 0 520 340"
      fill="none"
      aria-hidden="true"
    >
      <rect
        x="58.5"
        y="30.5"
        width="403"
        height="279"
        rx="10"
        stroke="currentColor"
        strokeOpacity="0.62"
      />
      <path d="M58.5 78.5H461.5" stroke="currentColor" strokeOpacity="0.28" />
      <circle cx="80" cy="55" r="4" stroke="currentColor" strokeOpacity="0.5" />
      <circle cx="95" cy="55" r="4" stroke="currentColor" strokeOpacity="0.5" />
      <circle cx="110" cy="55" r="4" stroke="currentColor" strokeOpacity="0.5" />

      <path d="M82 112H258" stroke="currentColor" strokeOpacity="0.55" />
      <path d="M82 136H356" stroke="currentColor" strokeOpacity="0.4" />
      <path d="M82 160H214" stroke="currentColor" strokeOpacity="0.3" />

      <path d="M82 218H300" stroke="currentColor" strokeOpacity="0.35" />
      <path d="M100 242H368" stroke="currentColor" strokeOpacity="0.35" />
      <path d="M100 266H272" stroke="currentColor" strokeOpacity="0.35" />
      <path d="M82 290H330" stroke="currentColor" strokeOpacity="0.35" />

      <rect
        x="352.5"
        y="196.5"
        width="86"
        height="94"
        rx="6"
        stroke="currentColor"
        strokeOpacity="0.45"
      />
      <path
        d="M371 245L382 258L407 228"
        stroke="currentColor"
        strokeWidth="2"
        strokeOpacity="0.8"
      />
    </svg>
  );
}
