function BrandMark({ size = 26 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      className="brand-mark-svg"
    >
      <path d="M14 2A12 12 0 0 0 14 26Z" fill="currentColor" />
      <circle cx="17.5" cy="5.5" r="1.15" fill="#c4ffff" />
      <circle cx="21" cy="7.5" r="1.05" fill="currentColor" />
      <circle cx="17.5" cy="9.5" r="1.15" fill="currentColor" />
      <circle cx="22.5" cy="11.5" r="1.1" fill="#c4ffff" />
      <circle cx="17.5" cy="14" r="1.2" fill="currentColor" />
      <circle cx="21.5" cy="14" r="1.1" fill="currentColor" />
      <circle cx="24.5" cy="14" r="0.95" fill="#c1ffd9" />
      <circle cx="22.5" cy="16.8" r="1.05" fill="currentColor" />
      <circle cx="17.5" cy="18.5" r="1.15" fill="#c4ffff" />
      <circle cx="21" cy="20.5" r="1.05" fill="currentColor" />
      <circle cx="17.5" cy="22.5" r="1.1" fill="currentColor" />
    </svg>
  );
}

export default BrandMark;
