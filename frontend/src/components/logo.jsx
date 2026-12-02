export default function Logo() {
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "10px",
        userSelect: "none",
      }}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 200 135"
        fill="none"
        style={{ height: "38px", width: "auto", flexShrink: 0 }}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="navPuenteGrad" x1="20" y1="90" x2="180" y2="90" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1E3A8A" />
            <stop offset="55%" stopColor="#0F766E" />
            <stop offset="100%" stopColor="#0D9488" />
          </linearGradient>
          <linearGradient id="navCuerpoGrad" x1="80" y1="40" x2="112" y2="88" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1E3A8A" />
            <stop offset="100%" stopColor="#0D9488" />
          </linearGradient>
        </defs>

        <circle cx="96" cy="27" r="5.5" fill="#E11D48" />
        <path d="M101 39C107 33 111 26 113 19C112 31 108 39 103 45Z" fill="#E11D48" />
        <path d="M84 49C90 38 98 37 102 43C106 54 99 68 80 87C89 75 95 62 94 50C92 44 88 45 84 49Z" fill="url(#navCuerpoGrad)" />
        <path d="M98 63C106 70 110 79 113 88C107 79 101 73 95 68Z" fill="#0D9488" />
        <path d="M20 124Q100 54 180 124L163 124Q100 76 37 124Z" fill="url(#navPuenteGrad)" />
        <rect x="45" y="103" width="8" height="21" fill="#1E3A8A" />
        <rect x="61" y="95" width="9" height="29" fill="#1B4D89" />
        <rect x="130" y="95" width="9" height="29" fill="#0E857D" />
        <rect x="147" y="103" width="8" height="21" fill="#0D9488" />
      </svg>

      <span style={{ fontSize: "1.25rem", letterSpacing: "-0.02em", lineHeight: 1 }}>
        <strong style={{ fontWeight: 800, color: "#1E3A8A" }}>Talento</strong>
        <span style={{ fontWeight: 600, color: "#0D9488" }}>SinBarreras</span>
      </span>
    </div>
  );
}