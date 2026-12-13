import summaristImg from '../assets/summarist.png';
import skinstricImg from '../assets/skinstric.png';
import ultraverseImg from '../assets/ultraverse.png';
import simplifiedFlixImg from '../assets/simplified-flix.png';
import './Projects.css';

const projects = [
  {
    id: 1,
    title: 'Summarist — Book Summary & Audio Platform',
    subtitle: 'Next.js, React, REST APIs, Firebase Auth, Stripe',
    description:
      'Architected and deployed a book summary platform featuring an authentication modal, custom audio player, live search bar, responsive sidebar, skeleton loading states, and Stripe integration for premium memberships.',
    image: summaristImg,
    liveUrl: 'https://advanced-virtual-internship-mjk-gmo.vercel.app/',
    githubUrl: 'https://github.com/adidasgrl32-debug/advanced-internship-mjk.git',
  },
  {
    id: 2,
    title: 'Skinstric — AI Skincare Experience',
    subtitle: 'Next.js, React, Tailwind CSS, AI API Integration',
    description:
      'Built an interactive Next.js and Tailwind CSS web experience connected to an AI skincare analysis API, featuring dynamic multi-step onboarding, custom animations, and responsive UI design.',
    image: skinstricImg,
    liveUrl: 'https://skinstric-mjk.vercel.app/',
    githubUrl: 'https://github.com/adidasgrl32-debug/skinstric-mjk.git',
  },
  {
    id: 3,
    title: 'Ultraverse — NFT Marketplace',
    subtitle: 'React, JavaScript, REST APIs, CSS3',
    description:
      'Transformed a static marketplace design into a dynamic single-page React application integrated with live backend APIs, featuring interactive carousels, real-time countdown timers, item filtering, dynamic author/item routing, and skeleton loading states.',
    image: ultraverseImg,
    liveUrl: 'https://melissak-internship-9dpb.vercel.app/',
    githubUrl: 'https://github.com/adidasgrl32-debug/melissak-internship.git',
  },
  {
    id: 4,
    title: 'Simplified Flix',
    subtitle: 'React, JavaScript, CSS3, Responsive UI',
    description:
      'Developed an interactive React application focused on clean state management, smooth skeleton loading states, and a responsive layout built for seamless browsing across desktop and mobile devices.',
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
            Here are some of my <span className="text--blue">projects</span>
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
                    <p className="project__description--para">{project.description}</p>
                    <div className="project__description--links">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="project__description--link"
                        aria-label={`${project.title} GitHub repository`}
                      >
                        <i className="fa-brands fa-github" aria-hidden="true"></i>
                      </a>
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="project__description--link"
                        aria-label={`${project.title} live demo`}
                      >
                        <i className="fas fa-link" aria-hidden="true"></i>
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
