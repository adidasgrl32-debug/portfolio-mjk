import summaristImg from '../assets/summarist.png';
import skinstricImg from '../assets/skinstric.png';
import ultraverseImg from '../assets/ultraverse.png';
import simplifiedFlixImg from '../assets/simplified-flix.png';
import './Projects.css';

const projects = [
  {
    id: 1,
    title: 'Summarist — Book Summary & Audio Platform',
    subtitle: 'Next.js • React • Firebase Auth • Stripe • REST APIs',
    description: [
      'Zero-Friction Members Access: Built a global modal context with a one-click Guest Login flow via Firebase Auth so members or potential premium members can immediately test authenticated features without creating an account.',
      'Dynamic Subscription Gating: Implemented conditional routing and UI state that checks user subscription tiers in real time, seamlessly directing free users to Stripe checkout while unlocking audio/text access for premium members.',
      'Custom Audio & Search UX: Built a custom React audio player with real-time progress tracking alongside a responsive search bar and skeleton loaders to keep navigation fast and layout-stable.'
    ],
    image: summaristImg,
    liveUrl: 'https://advanced-virtual-internship-mjk-gmo.vercel.app/',
    githubUrl: 'https://github.com/adidasgrl32-debug/advanced-internship-mjk',
  },
  {
    id: 2,
    title: 'Skinstric — AI Skincare Analysis Experience',
    subtitle: 'Next.js (App Router) • React • Tailwind CSS • Framer Motion • REST API',
    description:[
      'Server-Side API Proxy: Built a custom Next.js route handler (/api/phase-one) to relay user onboarding data to external Google Cloud Functions, eliminating CORS issues and ensuring reliable error handling.',
      'Choreographed Motion & Responsive Geometry: Engineered interactive hover states and multi-step transitions with Framer Motion (layoutId), adapting nested geometric layouts cleanly across desktop, tablet, and mobile viewports.',
      'Browser Media & Multi-Step State: Integrated navigator.mediaDevices for live selfie capture alongside strict input validation and localStorage state persistence across onboarding routes.'
    ],
    image: skinstricImg,
    liveUrl: 'https://skinstric-mjk.vercel.app/',
    githubUrl: 'https://github.com/adidasgrl32-debug/skinstric-mjk.git',
  },
  {
    id: 3,
    title: 'Ultraverse — NFT Marketplace',
    subtitle: 'React • JavaScript (ES6+) • REST APIs • CSS3',
    description:[
      'Real-Time Countdown Synchronization: Built self-updating countdown timers using React lifecycle hooks (useEffect / setInterval) with proper cleanup to prevent memory leaks across multiple active auction cards.',
      'Dynamic Routing & Query Filtering: Configured React Router with dynamic parameters (/item-details/:id, /author/:id) and connected filter dropdowns directly to backend query endpoints for instant sorting.',
      'Perceived Performance & UX: Replaced blank loading screens with shimmer skeleton placeholders across carousels and grids, eliminating layout shifts while fetching live marketplace data.'
    ],
    image: ultraverseImg,
    liveUrl: 'https://melissak-internship-9dpb.vercel.app/',
    githubUrl: 'https://github.com/adidasgrl32-debug/melissak-internship.git',
  },
  {
    id: 4,
    title: 'Simplified Flix — Movie Discovery App',
    subtitle: 'React • JavaScript (ES6+) • REST APIs • CSS3',
    description:[
      'Resilient Media & Asset Handling: Engineered CSS aspect-ratio containers and custom fallback placeholders for missing poster artwork so broken external image URLs never disrupt the grid layout.',
      'Predictable Async State: Managed loading, error, and empty states cleanly across category fetches, pairing them with shimmer skeleton loaders for smooth perceived performance.',
      'Mobile-First Responsive Layout: Built fluid CSS grid and horizontal scroll layouts that adapt seamlessly from touchscreens to widescreen monitors without horizontal overflow.'
    ],
    image: simplifiedFlixImg,
    liveUrl: 'https://react-final-project-mjk.vercel.app/',
    githubUrl: 'https://github.com/adidasgrl32-debug/react-final-project-mjk.git',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <div className="row">
          <h2 className="section__title">
            Featured Engineering <span className="text--blue"> Projects</span>
          </h2>

  <ul className="project__list">
  {projects.map((project) => (
    <li key={project.id} className="project">
      <div className="project__wrapper">
        <img
          src={project.image}
          alt={`${project.title} preview`}
          className="project__img"
        />
        <div className="project__wrapper--bg" />
        <div className="project__description">
          <h3 className="project__description--title">{project.title}</h3>
          <h4 className="project__description--sub-title">{project.subtitle}</h4>
          {Array.isArray(project.description) ? (
            <ul className="project__description--para project__description--list">
              {project.description.map((bullet, index) => {
                const cleanBullet = bullet.replace(/^•\s*/, '');
                const [title, ...rest] = cleanBullet.split(':');
                return (
                  <li key={index} className="project__description--item">
                    {rest.length > 0 ? (
                      <>
                        <strong>{title}:</strong>
                        {rest.join(':')}
                      </>
                    ) : (
                      cleanBullet
                    )}
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="project__description--para">{project.description}</p>
          )}

          <div className="project__description--links">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="project__description--link"
              aria-label={`${project.title} GitHub repository`}
            >
              <i className="fa-brands fa-github" aria-hidden="true"></i>
                <span>GitHub</span>
            </a>
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="project__description--link"
              aria-label={`${project.title} live demo`}
            >
              <i className="fas fa-link" aria-hidden="true"></i>
                <span>Live Demo</span>
            </a>
          </div>
        </div>
      </div>
    </li>
  ))}
</ul>
        </div>
      </div>
    </section>
  );
}
