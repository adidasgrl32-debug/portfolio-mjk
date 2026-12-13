const techStack = [
  {
    name: 'HTML',
    svg: (
      <svg viewBox="0 0 128 128" className="modal__language--img" aria-hidden="true">
        <path fill="#E44D26" d="M19 114L9 0h110l-10 114-45 13-45-13z" />
        <path fill="#F16529" d="M64 117l36-10 9-98H64v108z" />
        <path fill="#EBEBEB" d="M64 52H46l-1-14h19V24H30l3 42h31V52zm0 36l-15-4-1-11H34l2 22 28 8V88z" />
        <path fill="#FFF" d="M64 52v14h17l-2 18-15 4v15l28-8 3-33 1-10H64zm0-28v14h33l1-14H64z" />
      </svg>
    ),
  },
  {
    name: 'CSS',
    svg: (
      <svg viewBox="0 0 128 128" className="modal__language--img" aria-hidden="true">
        <path fill="#1572B6" d="M19 114L9 0h110l-10 114-45 13-45-13z" />
        <path fill="#33A9DC" d="M64 117l36-10 9-98H64v108z" />
        <path fill="#FFF" d="M64 52h18l1-14H64V24h34l-3 42H64V52zm0 36l15-4 2-18H64V52h31l-3 33-28 8V88z" />
        <path fill="#EBEBEB" d="M64 52v14H47l-1-14h18zm0 36v15l-28-8-2-22h14l1 11 15 4zm0-64v14H31l-1-14h34z" />
      </svg>
    ),
  },
  {
    name: 'JavaScript',
    svg: (
      <svg viewBox="0 0 128 128" className="modal__language--img" aria-hidden="true">
        <rect width="128" height="128" rx="16" fill="#F7DF1E" />
        <path
          fill="#000"
          d="M34 106l10-6c2 4 4 7 8 7 4 0 7-2 7-9V53h13v45c0 14-8 20-20 20-11 0-16-6-18-12zm45-1l10-6c3 5 6 8 12 8 5 0 9-3 9-6 0-4-3-6-9-8l-3-1c-9-4-15-9-15-19 0-10 7-17 19-17 8 0 14 3 18 10l-10 6c-2-4-5-6-8-6-4 0-6 2-6 6 0 4 2 5 8 8l3 1c11 5 17 9 17 20 0 11-9 18-21 18-12 0-20-6-23-13z"
        />
      </svg>
    ),
  },
  {
    name: 'Tailwind CSS',
    svg: (
      <svg viewBox="0 0 128 128" className="modal__language--img" aria-hidden="true">
        <path
          fill="#38BDF8"
          d="M64 32C46.9 32 36.3 40.5 32 57.6c6.4-8.5 13.9-11.7 22.4-9.6 4.9 1.2 8.3 4.7 12.2 8.6 6.3 6.4 13.5 13.8 29.4 13.8 17.1 0 27.7-8.5 32-25.6-6.4 8.5-13.9 11.7-22.4 9.6-4.9-1.2-8.3-4.7-12.2-8.6C87.1 39.4 79.9 32 64 32zM32 70.4C14.9 70.4 4.3 78.9 0 96c6.4-8.5 13.9-11.7 22.4-9.6 4.9 1.2 8.3 4.7 12.2 8.6 6.3 6.4 13.5 13.8 29.4 13.8 17.1 0 27.7-8.5 32-25.6-6.4 8.5-13.9 11.7-22.4 9.6-4.9-1.2-8.3-4.7-12.2-8.6-6.3-6.4-13.5-13.8-29.4-13.8z"
        />
      </svg>
    ),
  },
  {
    name: 'React',
    svg: (
      <svg viewBox="0 0 128 128" className="modal__language--img" aria-hidden="true">
        <circle cx="64" cy="64" r="11" fill="#087EA4" />
        <g stroke="#087EA4" strokeWidth="5.5" fill="none">
          <ellipse cx="64" cy="64" rx="54" ry="21" />
          <ellipse cx="64" cy="64" rx="54" ry="21" transform="rotate(60 64 64)" />
          <ellipse cx="64" cy="64" rx="54" ry="21" transform="rotate(120 64 64)" />
        </g>
      </svg>
    ),
  },
  {
    name: 'Next.js',
    svg: (
      <svg viewBox="0 0 128 128" className="modal__language--img" aria-hidden="true">
        <circle cx="64" cy="64" r="56" fill="#0F172A" />
        <path
          fill="#FFF"
          d="M44 88V40h9l33 44V40h8v48h-9L52 44v44h-8z"
        />
        <rect x="86" y="40" width="8" height="32" fill="#FFF" />
      </svg>
    ),
  },
  {
    name: 'PostgreSQL',
    svg: (
      <svg viewBox="0 0 128 128" className="modal__language--img" aria-hidden="true">
        <rect width="128" height="128" rx="24" fill="#336791" />
        <text
          x="64"
          y="78"
          textAnchor="middle"
          fill="#FFF"
          fontFamily="sans-serif"
          fontWeight="800"
          fontSize="44"
        >
          PG
        </text>
      </svg>
    ),
  },
  {
    name: 'Node.js',
    svg: (
      <svg viewBox="0 0 128 128" className="modal__language--img" aria-hidden="true">
        <polygon points="64,8 114,36 114,92 64,120 14,92 14,36" fill="#5FA04E" />
        <text
          x="64"
          y="76"
          textAnchor="middle"
          fill="#FFF"
          fontFamily="sans-serif"
          fontWeight="800"
          fontSize="36"
        >
          JS
        </text>
      </svg>
    ),
  },
];

export default function TechIcons() {
  return (
    <div className="modal__languages">
      {techStack.map((tech) => (
        <figure key={tech.name} className="modal__language">
          {tech.svg}
          <span className="language__name">{tech.name}</span>
        </figure>
      ))}
    </div>
  );
}
