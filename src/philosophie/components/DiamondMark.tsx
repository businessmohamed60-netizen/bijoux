type DiamondMarkProps = {
  className?: string;
  strokeWidth?: number;
};

/** Diamant taillé en brillant, dessiné au trait — motif signature de la Maison. */
export function DiamondMark({ className, strokeWidth = 1.2 }: DiamondMarkProps) {
  return (
    <svg
      viewBox="0 0 100 88"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinejoin="round"
      strokeLinecap="round"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path d="M22 4h56l18 26-46 54L4 30z" />
      <path d="M4 30h92" />
      <path d="M22 4l6 26M78 4l-6 26M28 30L50 4l22 26M28 30l22 54 22-54" />
    </svg>
  );
}
