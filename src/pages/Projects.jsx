import projects from "../data/Projects.js"
import './projects.css'
import { Navigation } from 'swiper/modules';
import { useState, useRef } from 'react';
import { Css, C, CPlusplus, Python, Javascript, Html5, Handlebars, Mongodb, Docker, Typescript, Prisma, GoogleCalendar } from "@dev.icons/react";
import { Link } from "react-router-dom";

import { Swiper, SwiperSlide } from 'swiper/react';
import { Header, SocialMedia } from "./Home.jsx";

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';

//devicon connections 
const techIcons = {
  "Typescript": Typescript,
  "Python": Python,
  "Css": Css,
  "C": C,
  "C++": CPlusplus,
  "Javascript": Javascript,
  "Html5": Html5,
  "Handlebars": Handlebars,
  "Mongodb": Mongodb,
  "Docker": Docker,
  "Prisma": Prisma,
  "Google Calendar": GoogleCalendar,
};

// Navigation bar on top of slides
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

export function Icons({ languages, size }) {
  return (
    <div className="icons">
      {languages.map((language) => {
        const Icon = techIcons[language];

        return Icon ? (
          <span className="icon-wrapper" key={language}>
            <Icon className="icon" size={size} />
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
      <Header />
      <main>
        <div className="total">
          <ProjectNav
            projects={projects}
            activeProject={activeProject}
            setActiveProject={setActiveProject}
            swiperRef={swiperRef}
          />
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
                    <h1 >{slide.title}</h1>
                    <h2 className="theTitle">{slide.description}</h2>
                    <Icons languages={slide.technologies} size={64} />
                    <Link to={`/projects/${slide.id}`} className="view-more">
                      View Project
                    </Link>
                  </div>
                  {slide.cover !== "" && (
                    <img src={slide.cover} alt={slide.title} />
                  )}
                </div>

              </SwiperSlide>

            ))}
          </Swiper>
        </div>
      </main >
      <div className="footer">
        <SocialMedia />
      </div>
    </>
  );
}

export default Projects;