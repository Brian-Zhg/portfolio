import projects from "../data/Projects.js"
import './projects.css'
import { Pagination } from 'swiper/modules';

import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';


function Projects() {
  return (
    <>
      <h1>Projects</h1>
      <main>
        <Swiper modules={[Pagination]}
          grabCursor
          initialSlide={2}
          centeredSlides
          slidesPerView="auto"
          speed={800}
          slideToClickedSlide
        >
          {projects.map((slide, index) => (
            
            <SwiperSlide key={index}>
              <div className="title">
                <h1>{slide.title}</h1>
              </div>
              {slide.cover !== "" && (
                <img src={slide.cover} alt={slide.title} />
              )}
            </SwiperSlide>
          ))}
        </Swiper>
      </main>
    </>
  );
}

export default Projects;