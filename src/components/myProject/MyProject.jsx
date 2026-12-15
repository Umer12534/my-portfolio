import React, { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay, EffectFade } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

import "./MyProject.css";

// ─── Project Data (manually added) ─────────────────────────
// To add a new project: copy one block below, paste it at the
// end of the array, and change the values. Make sure each
// project has a unique "id".
//
//   {
//     id: 5,                              // unique number
//     title: "Project Name",
//     description: "Short description of the project.",
//     image: "/image/your_image.png",     // local image or full URL
//     tags: ["React.js", "Firebase"],     // technologies used
//     link: "https://your-live-link.com", // live demo, use null to hide the button
//     github: "https://github.com/Umer12534/repo-name", // use null to hide the button
//     year: "2026",
//     at: "Personal Project",             // where/why it was built
//   },
const projects = [
  {
    id: 1,
    title: "Genitic_insight",
    description:
      "Genetic Insight is a SaaS platform that streamlines machine learning model training on DNA and RNA sequence data. With a user-friendly web interface and robust Python backend, it allows researchers to upload genetic data, configure ML models, and visualize results—all without advanced programming skills.",
    image: "/image/genetic_insight.png",
    tags: ["Django", "Python", "NumPy/Pandas", "scikit-learn", "HTML/CSS/JS"],
    link: null,
    github: "https://github.com/Umer12534/Genitic_insight",
    year: "2025",
    at: "Bs-IT FYP",
  },

  {
    id: 2,
    title: "TheHairLocs",
    description:
      "A full-stack e-commerce platform built with React.js and Firebase, featuring authentication, product listing, cart, checkout, and an admin dashboard to mange product/category. Integrated Firestore and Firebase Storage for real-time data and optimized media handling. Includes an AI chatbot (Groq API) to assist users with personalized hair care guidance and product recommendations.",
    image: "/image/the_hair_locs.png",
    tags: [
      "React.js",
      "Firebase (Auth, Firestore, Storage)",
      "Groq API",
      "JavaScript",
      "HTML5",
      "CSS3",
    ],
    link: "https://myhairlocs.netlify.app/",
    github: "https://github.com/Umer12534/thehairlocs",
    year: "2026",
    at: "Vision Birds Tech",
  },

  {
    id: 3,
    title: "Weather App",
    description:
      "A desktop weather app that fetches current conditions for a city from the OpenWeatherMap API and displays temperature, humidity, wind, visibility, and sunrise/sunset. It includes light and dark themes and remembers the last searched city",
    image: "/image/Weather-App-img.png",
    tags: ["HTTP Requests", "Dark Mode", "REST API", "Python"],
    link: null,
    github: "https://github.com/Umer12534/Weather-App",
    year: "2023",
    at: "Bs-IT Mini Project",
  },

  {
    id: 4,
    title: "Weather Dashboard",
    description:
      "Beautiful weather app with",
    image:
      "/image/Wather-Web-img.png",
    tags: ["Vue.js", "D3.js", "OpenWeather API", "Leaflet"],
    link: null,
    github: null,
    year: "2023",
    at: "Bs-IT FYP",
  },
];

// ─── Arrow Icons ───────────────────────────────────────────
const ArrowLeft = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polyline points="15 18 9 12 15 6" />
  </svg>
);

const ArrowRight = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polyline points="9 18 15 12 9 6" />
  </svg>
);

const ExternalLink = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    <polyline points="15 3 21 3 21 9" />
    <line x1="10" y1="14" x2="21" y2="3" />
  </svg>
);

const GithubIcon = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.18 1.83 1.18 3.09 0 4.42-2.69 5.4-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
  </svg>
);

// ─── Component ─────────────────────────────────────────────
const MyProjects = () => {
  const swiperRef = useRef(null);
  const paginationRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const total = projects.length;
  const progressWidth = `${((activeIndex + 1) / total) * 100}%`;

  // Pad counter: 01 / 04
  const fmt = (n) => String(n).padStart(2, "0");

  return (
    <section className="projects-section section-shell">
      <div className="section-container">
        {/* ── Header ── */}
        <div className="wid-header section-header">
          <div className="wid-header__accent"></div>
          <h2 className="wid-title">My Project</h2>
          <p className="wid-subtitle">
            A selection of work I’ve built using modern technologies and clean
            UI principles
          </p>
        </div>

        <div className="projects-header section-header">
          <div className="projects-header-left">
            <span className="projects-eyebrow">Selected Work</span>
            <h2 className="projects-title">
              Featured
              <span> Projects</span>
            </h2>
          </div>
          <div className="projects-counter" aria-hidden="true">
            {fmt(activeIndex + 1)}&nbsp;/&nbsp;{fmt(total)}
          </div>
        </div>

        {/* ── Carousel ── */}
        <div className="projects-carousel">
          <Swiper
            className="projects-swiper"
            modules={[Pagination, Autoplay, EffectFade]}
            effect="fade"
            fadeEffect={{ crossFade: true }}
            slidesPerView={1}
            pagination={{ clickable: true }}
            autoplay={{
              delay: 5000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            loop={true}
            onBeforeInit={(swiper) => {
              swiper.params.pagination.el = paginationRef.current;
            }}
            onSwiper={(swiper) => (swiperRef.current = swiper)}
            onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
          >
            {projects.map((project, index) => (
              <SwiperSlide key={project.id}>
                <article className="project-card">
                  {/* Left — Visual */}
                  <div className="card-visual">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="card-image"
                      loading="lazy"
                    />
                    <div className="card-visual-overlay" />
                    <span className="card-year">{project.year}</span>
                    <span className="card-at">{project.at}</span>
                    <span className="card-number" aria-hidden="true">
                      {fmt(index + 1)}
                    </span>
                  </div>

                  {/* Right — Content */}
                  <div className="card-content">
                    <div className="card-tags">
                      {project.tags.map((tag, i) => (
                        <span key={i} className="card-tag">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <h3 className="card-title">{project.title}</h3>

                    <p className="card-description">{project.description}</p>

                    <div className="card-footer">
                      {project.link && (
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="card-link"
                        >
                          <span>View Project</span>
                          <ExternalLink />
                        </a>
                      )}
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="card-link card-link--github"
                        >
                          <span>GitHub</span>
                          <GithubIcon />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* ── Navigation Bar ── */}
        <div className="projects-nav">
          {/* Pagination dots */}
          <div className="projects-pagination" ref={paginationRef} />

          {/* Progress line */}
          <div className="progress-line" aria-hidden="true">
            <div className="progress-fill" style={{ width: progressWidth }} />
          </div>

          {/* Prev / Next */}
          <div className="nav-buttons">
            <button
              className="nav-btn"
              onClick={() => swiperRef.current?.slidePrev()}
              aria-label="Previous project"
            >
              <ArrowLeft />
            </button>
            <button
              className="nav-btn"
              onClick={() => swiperRef.current?.slideNext()}
              aria-label="Next project"
            >
              <ArrowRight />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MyProjects;