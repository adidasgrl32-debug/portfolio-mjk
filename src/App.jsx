import { useState, useEffect } from 'react';
import './index.css';
import HeroVisual from './components/HeroVisual.jsx';
import logo from './assets/logo.svg';
import TechIcons from './components/TechIcons.jsx';
import Projects from './components/Projects.jsx';
import emailjs from '@emailjs/browser';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDarkTheme, setIsDarkTheme] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [formStatus, setFormStatus] = useState('idle'); 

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
                I turn complex ideas into fast, interactive and user-friendly web experiences. Here’s more{' '}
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
                    rel="noopener noreferrer"
                    className="landing__content--link"
                    id="link3"
                    aria-label="View and download resume PDF"
                  >
                    <i className="fa-regular fa-file-pdf landing__content--link-img" aria-hidden="true"></i>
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
                     Top ↑
                    <i className="fas fa-arrow-up" aria-hidden="true"></i>
                  </span>
                </a>
              </div>
              <ul className="footer__social-links">
                <li className="footer__social-link">
                  <a href="https://www.linkedin.com/in/melissa-killen-65887413a/" target="_blank">LinkedIn</a>
                </li>
                  <li className="footer__social-link">
                  <a href="https://github.com/adidasgrl32-debug" target="_blank">GitHub</a>
                </li>
                 <li className="footer__social-link">
                  <a href="assets/resume.pdf" target="_blank">Resume</a>
                </li>
              </ul>
              <p className="copyright">Copyright &copy; 2026 Melissa J. Killen</p>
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
              {/* Left Half: About */}
            <div className="modal__half modal__about">
              <h2 className="modal__title">Here's more about my work.</h2>
              <h3 className="modal__subtitle">Frontend Software Engineer</h3>
                <p className="modal__description">
                  I'm a <b className="text--blue">frontend software engineer</b> who loves crafting web experiences that feel effortless to use.
               </p>
               <p className="modal__description" style={{ marginTop: '14px' }}>
                  Before transitioning full-time into frontend engineering, I managed a live enrollment website—giving me hands-on experience with real user traffic, conversion flows, and building reliable interfaces under real-world constraints.
               </p>
              <TechIcons />
            </div>

              {/* Right Half: Contact Form */}
              <div className="modal__half modal__contact">
                <i
                  className="fas fa-times modal__exit click"
                  onClick={toggleModal}
                  aria-hidden="true"
                ></i>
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
    </div>
  );
}

export default App;
