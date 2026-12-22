import { useState, useEffect } from 'react';
import './index.css';
import HeroVisual from './components/HeroVisual.jsx';
import logo from './assets/logo.svg';
import TechIcons from './components/TechIcons.jsx';
import Projects from './components/Projects.jsx';
import emailjs from '@emailjs/browser';
import { Analytics } from "@vercel/analytics/react"

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDarkTheme, setIsDarkTheme] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [formStatus, setFormStatus] = useState('idle'); 
  const [copied, setCopied] = useState(false);
  const email = 'adidasgrl32@gmail.com';

  const scaleFactor = 1 / 20;

  useEffect(() => {
    document.body.classList.toggle('modal--open', isModalOpen);
  }, [isModalOpen]);

  useEffect(() => {
    document.body.classList.toggle('dark-theme', isDarkTheme);
  }, [isDarkTheme]);

  useEffect(() => {
    document.body.classList.toggle('menu--open', isMenuOpen);
  }, [isMenuOpen]);

  function moveBackground(event) {
    const shapes = document.querySelectorAll('.shape');
    const x = event.clientX * scaleFactor;
    const y = event.clientY * scaleFactor;

    for (let i = 0; i < shapes.length; ++i) {
      const isOdd = i % 2 !== 0;
      const boolInt = isOdd ? -1 : 1;
      shapes[i].style.transform = `translate(${x * boolInt}px, ${y * boolInt}px) rotate(${x * boolInt * 10}deg)`;
    }
  }

  function toggleModal() {
    setIsModalOpen((prev) => {
     const nextState = !prev;
      if (nextState) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        setFormStatus('idle');
      }
      return nextState;
    });
  }

  function toggleContrast(event) {
    if (event) event.preventDefault();
    setIsDarkTheme((prev) => !prev);
  }

  function handleContactSubmit(event) {
    event.preventDefault();
    setFormStatus('loading');

     window.emailjs
      .sendForm(
      'service_0byqd0o',
      'template_ugly7fj',
      event.target,
      { publicKey: 'OM0ys2uHps6RHXBKf' }
    )
    .then(() => {
      setFormStatus('success');
      event.target.reset();
    })
    .catch((error) => {
      console.error('EmailJS error:', error);
      setFormStatus('idle');
      alert(
       'The email service is temporarily unavailable. Please contact me directly at adidasgrl32@gmail.com'
    );
   });
  }

  const handleCopyEmail = async () => {
  try {
    await navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  } catch (err) {
    console.error('Failed to copy email:', err);
  }
};

  return (
    <div className="App" onMouseMove={moveBackground}>
      <div id="landing">
        <div className="landingview">
          <nav>
            <img id="personal-logo" src={logo} alt="Personal logo" />
            <ul className="nav__link--list">
              <li className="nav__link--item">
                <a href="#projects">Projects</a>
              </li>
              <li className="nav__link--item">
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    toggleModal();
                  }}
                >
                  Contact
                </a>
              </li>
              <li className="nav__link--item">
                <a href="#theme" onClick={toggleContrast} aria-label="Toggle dark mode">
                  <i className="fa-solid fa-circle-half-stroke" aria-hidden="true"></i>
                </a>
              </li>
            </ul>

            <button
              type="button"
              className="btn__menu"
              onClick={() => setIsMenuOpen(true)}
              aria-label="Open menu"
            >
              <i className="fas fa-bars" aria-hidden="true"></i>
            </button>

            <div className="menu__backdrop">
              <button
                type="button"
                className="btn__menu btn__menu--close"
                onClick={() => setIsMenuOpen(false)}
                aria-label="Close menu"
              >
                <i className="fas fa-times" aria-hidden="true"></i>
              </button>
              <div className="btn__menu--list">
                <a
                  href="#projects"
                  className="btn__menu--item"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Projects
                </a>
                <a
                  href="#contact"
                  className="btn__menu--item"
                  onClick={(e) => {
                    e.preventDefault();
                    setIsMenuOpen(false);
                    toggleModal();
                  }}
                >
                  Contact
                </a>
                <button
                  type="button"
                  className="btn__menu--item light__button"
                  onClick={() => {
                    setIsDarkTheme(true);
                    setIsMenuOpen(false);
                  }}
                >
                  Dark Mode
                </button>
                <button
                  type="button"
                  className="btn__menu--item dark__button"
                  onClick={() => {
                    setIsDarkTheme(false);
                    setIsMenuOpen(false);
                  }}
                >
                  Light Mode
                </button>
              </div>
            </div>
          </nav>

          <div className="landing__content">
            <div className="landing__content--text">
              <h1 className="landing__content--title">Hey there!</h1>
              <p className="landing__content--description">
                I'm Melissa, a{' '}
                <b className="text--blue">frontend software engineer.</b>{' '}
                I turn complex ideas into fast, interactive, and user-friendly web experiences. Here’s more{' '}
                <b className="text--blue click" onClick={toggleModal}>
                  about my work.
                </b>
              </p>
              <ul className="landing__content--links">
                <li>
                  <a
                    href="https://www.linkedin.com/in/melissa-killen-65887413a/"
                    rel="noreferrer"
                    target="_blank"
                    className="landing__content--link"
                    id="link1"
                  >
                    <i className="fa-brands fa-linkedin-in landing__content--link-img" aria-hidden="true"></i>
                  </a>
                </li>
                <li>
                  <a
                    href="https://github.com/adidasgrl32-debug"
                    rel="noreferrer"
                    target="_blank"
                    className="landing__content--link"
                    id="link2"
                  >
                    <i className="fa-brands fa-github landing__content--link-img" aria-hidden="true"></i>
                  </a>
                </li>
                <li>
                  <a
                    href="/assets/resume.pdf"
                    target="_blank"
                    rel="noreferrer"
                    className="landing__content--link"
                    aria-label="Download Resume (PDF)"
                    title="Resume (PDF)"
                  >
                   <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <polyline points="14 2 14 8 20 8" />
                      <line x1="16" y1="13" x2="8" y2="13" />
                      <line x1="16" y1="17" x2="8" y2="17" />
                      <line x1="10" y1="9" x2="8" y2="9" />
                    </svg>
                  </a>
                </li>
              </ul>
            </div>
            <HeroVisual />
              </div>
            </div>
          </div>
          <Projects />

          <footer>
            <div className="footer__content">
              <div className="footer__logo--container">
                <a href="#" className="footer__anchor">
                <img id="personal-logo" src={logo} alt="Personal logo" />
                  <span className="footer__logo__popper"> 
                     Top
                    <i className="fas fa-arrow-up" aria-hidden="true"></i>
                  </span>
                </a>
              </div>
              <ul className="footer__social-links">
                <li className="footer__social-link">
                  <a href="https://www.linkedin.com/in/melissa-killen-65887413a/"  target="_blank" rel="noreferrer">LinkedIn</a>
                </li>
                  <li className="footer__social-link">
                  <a href="https://github.com/adidasgrl32-debug" target="_blank" rel="noreferrer">GitHub</a>
                </li>
                 <li className="footer__social-link">
                  <a href="assets/resume.pdf" target="_blank" rel="noreferrer">Resume</a>
                </li>
              </ul>
              <p className="copyright">Copyright &copy; 2026 Melissa J. Killen</p>
               <p className="copyright">Built with React & CSS • Mesa, AZ (Open to Remote & Hybrid)</p>
            </div>
          </footer>
          
             <button
              type="button"
              className="mail__btn"
              onClick={toggleModal}
              aria-label="Open contact modal"
            >
              <i className="fa-solid fa-envelope mail__btn--link" aria-hidden="true"></i>
            </button>
          <div className="modal modal__original">
               <button
                  type="button"
                  className="modal__exit click"
                  onClick={toggleModal}
                  aria-label="Close modal"
                  >
                  <i className="fas fa-times" aria-hidden="true"></i>
                </button>
              {/* Left Half: About */}
            <div className="modal__half modal__about">
              <h2 className="modal__title">A little more about me</h2>
              <h3 className="modal__subtitle">Frontend Software Engineer</h3>
                <p className="modal__description">
                  I'm a <b className="text--blue">frontend software engineer</b> who loves crafting web experiences that feel effortless to use.
               </p>
               <p className="modal__description" style={{ marginBottom: '16px' }}>
                  Before transitioning full-time into frontend engineering, I managed a live enrollment website—giving me hands-on experience with real user traffic, conversion flows, and building reliable interfaces under real-world constraints.
               </p>
                <p className="modal__subtitle">
                  <b className="text--blue">Technologies I work with:</b>
                </p>
              <TechIcons />
              <div className="modal__subtitle">
              <h3>
                  <b className="text--blue">Currently focused on:</b>
                </h3>
                  <ul>
                  <li> • Building responsive web applications</li>
                  <li> • Creating intuitive user experiences</li>
                  <li> • Writing clean, maintainable code</li>
                  </ul>
                </div>
            </div>

              {/* Right Half: Contact Form */}
              <div className="modal__half modal__contact">
                <h2 className="modal__title">Let’s connect!</h2>
                <h3 className="modal__subtitle">
                  I'm currently open to frontend engineering roles and new projects—drop a note below.
                </h3>
                <form className="contact__form" onSubmit={handleContactSubmit}>
                  <div className="form__item">
                    <label htmlFor="user_name" className="form__item--label">Name</label>
                    <input type="text" name="user_name" className="input" id="user_name" required />
                  </div>
                  <div className="form__item">
                    <label htmlFor="user_email" className="form__item--label">Email</label>
                    <input type="email" name="user_email" className="input" id="user_email" required />
                  </div>
                  <div className="form__item">
                    <label htmlFor="message" className="form__item--label">Message</label>
                    <textarea name="message" className="input" id="message" required></textarea>
                  </div>
                  <button
                    id="contact__submit"
                    type="submit"
                    className="form__submit"
                    disabled={formStatus === 'loading'}
                  >
                    Send Message
                  </button>
                </form>

              <div className="modal__direct-contact">
                  <span className="modal__direct-label">Or email me directly:</span>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className={`modal__copy-btn ${copied ? 'modal__copy-btn--copied' : ''}`}
                  aria-label={copied ? 'Email copied to clipboard' : `Copy ${email} to clipboard`}
                >
                  <span>{copied ? 'Copied to clipboard!' : email}</span>
                {copied ? (
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
               ) : (
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                </svg>
                  )}
            </button>
            </div>

                <div
                  className={`modal__overlay modal__overlay--loading ${
                    formStatus === 'loading' ? 'modal__overlay--visible' : ''
                  }`}
                >
                  <i className="fas fa-spinner" aria-hidden="true"></i>
                </div>

                <div
                  className={`modal__overlay modal__overlay--success ${
                    formStatus === 'success' ? 'modal__overlay--visible' : ''
                  }`}
                >
                  Message received! Thanks for reaching out—I’ll get back to you soon.
                  <i
                    className="fas fa-times modal__exit click"
                    onClick={toggleModal}
                    aria-hidden="true"
                  ></i>
                </div>
        </div>
      </div>
      <Analytics />
    </div>
  );
}

export default App;
