export default function Logo({ size = 56 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="La UNI Restobar logo"
    >
      {/* Mug body */}
      <rect x="18" y="30" width="50" height="52" rx="6" fill="#E8A020" />
      {/* Mug handle */}
      <path
        d="M68 42 Q88 42 88 56 Q88 70 68 70"
        stroke="#C47D10"
        strokeWidth="8"
        fill="none"
        strokeLinecap="round"
      />
      {/* Foam */}
      <ellipse cx="43" cy="30" rx="25" ry="10" fill="#FFF8EE" />
      <circle cx="30" cy="27" r="8" fill="#FFF8EE" />
      <circle cx="43" cy="24" r="10" fill="#FFF8EE" />
      <circle cx="56" cy="27" r="8" fill="#FFF8EE" />
      {/* UNI text on mug */}
      <text
        x="43"
        y="62"
        textAnchor="middle"
        fontSize="18"
        fontWeight="900"
        fontFamily="'Bebas Neue', sans-serif"
        fill="#0D0B08"
        letterSpacing="1"
      >
        UNI
      </text>
    </svg>
  );
}
