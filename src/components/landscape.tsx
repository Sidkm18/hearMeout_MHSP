// Shared illustration for the cover and the student workspace.
export function Landscape({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 600 410" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id="sky" x2="0" y2="1">
          <stop stopColor="#b7d8ce" /><stop offset=".74" stopColor="#ffebc8" />
        </linearGradient>
        <linearGradient id="lake" x2="0" y2="1">
          <stop stopColor="#ffe3ae" /><stop offset="1" stopColor="#80ada1" />
        </linearGradient>
      </defs>
      <path fill="url(#sky)" d="M0 0h600v410H0z" />
      <circle cx="366" cy="166" r="84" fill="#fff1bf" />
      <path fill="#f6b689" d="M0 179Q56 131 137 177T313 205Q415 178 505 119T600 125V307H0Z" />
      <path fill="#d98966" d="M170 260Q328 235 426 177T600 146V265Z" />
      <path fill="#79a294" d="M0 108Q86 116 167 175T356 252H0Z" />
      <path fill="url(#lake)" d="M0 242H600V410H0Z" />
      <path fill="#467e73" d="M600 164Q524 157 456 210T309 246L600 267Z" />
      <path fill="#285e55" d="M0 168Q74 176 132 218T311 273L0 294ZM600 228Q517 241 481 273T286 320L600 352Z" />
      <path d="M268 256h85m13 9h47m-115 15h100m-143 10h67m39 7h23m-171 17h71" stroke="#ffe6b6" strokeWidth="3" strokeLinecap="round"/>
      <path d="M121 86q13-4 24 8 4-15 19-18m11 39q8-3 17 5 3-10 14-12m-1-52q8-2 14 6 3-9 12-10" stroke="#234d48" strokeWidth="3" fill="none" strokeLinecap="round"/>
      <path fill="#133e39" d="M0 245Q94 260 179 318T427 410H0ZM600 290Q515 285 460 349T264 410H600Z" />
      {[16,47,93,550,583].map((x,i) => (
        <g key={x} transform={`translate(${x} ${[154,187,232,236,184][i]})`} fill="#133e39">
          <path d="M0 0l-18 46 9-4-19 40 15-6-25 48 30-7v33H7v-34l32 9-26-49 15 6-20-41 10 4Z"/>
        </g>
      ))}
    </svg>
  )
}
