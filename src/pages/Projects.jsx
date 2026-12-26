import projects from "../data/Projects.js"
import './projects.css'
import { Pagination, Navigation } from 'swiper/modules';
import { useState, useRef } from 'react';
import { Css, C, CPlusplus, Python, Javascript, Html5, Handlebars, Mongodb, Docker, Typescript, } from "@dev.icons/react";

import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';

const techIcons = {
  "Typescript": Typescript,
  "Python": Python,
  "Css": Css,
  "C": C,
  "CPlusplus": CPlusplus,
  "Javascript": Javascript,
  "Html5": Html5,
  "Handlebars": Handlebars,
  "Mongodb": Mongodb,
  "Docker": Docker
};

function ProjectNav({ projects, activeProject, setActiveProject, swiperRef }) {
  return (
    <nav className="project-nav">
      {projects.map((project, index) => (
        <button
          key={project.title}
          className={activeProject === index ? "active" : ""}
          onClick={() => {
            setActiveProject(index);
            swiperRef.current.slideToLoop(index);
          }}
        >
          {project.title}
        </button>
      ))}
    </nav>
  );
}

function Icons({ languages }) {
  return (
    <div className="icons">
      {languages.map((language) => {
        const Icon = techIcons[language];

        return Icon ? (
          <span className="icon-wrapper" key={language}>
            <Icon className="icon" size={64} />
            <span className="tooltip">{language}</span>
          </span>
        ) : null;
      })}
    </div>
  );
}

function Projects() {
  const swiperRef = useRef(null);
  const [activeProject, setActiveProject] = useState(0);
  return (
    <>
      <ProjectNav
        projects={projects}
        activeProject={activeProject}
        setActiveProject={setActiveProject}
        swiperRef={swiperRef}
      />
      <main>
        <Swiper
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          onSlideChange={(swiper) => {
            setActiveProject(swiper.realIndex);
          }}
          modules={[Navigation]}
          navigation
          initialSlide={0}
          centeredSlides={false}
          slidesPerView="auto"
          speed={800}
          slideToClickedSlide
          loop={true}
          allowTouchMove={false}
        >
          {/* add the slide link back  */}
          {projects.map((slide, index) => (
            <SwiperSlide key={index}>
              <div className="projects">
                <div className="title">
                  <h1>{slide.title}</h1>
                  <h2>{slide.description}</h2>
                  <Icons languages={slide.technologies} />
                  {slide.link && (
                    <a
                      className="view-more"
                      href={slide.link}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View more
                    </a>
                  )}
                </div>
                {slide.cover !== "" && (
                  <img src={slide.cover} alt={slide.title} />
                )}
              </div>
            </SwiperSlide>

          ))}
        </Swiper>
      </main >
    </>
  );
}

export default Projects;