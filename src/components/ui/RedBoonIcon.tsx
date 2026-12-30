/** Blood drop with a heart cut out of the middle, so the background shows through. */
export function RedBoonIcon({ size, className }: { size?: number; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path
        fillRule="evenodd"
        d="M12 1C12 1 3.8 9.6 3.8 14.8a8.2 8.2 0 0 0 16.4 0C20.2 9.6 12 1 12 1Zm0 18.8-3.6-3.5a2.4 2.4 0 0 1 3.4-3.4l.2.2.2-.2a2.4 2.4 0 0 1 3.4 3.4Z"
      />
    </svg>
  );
}
