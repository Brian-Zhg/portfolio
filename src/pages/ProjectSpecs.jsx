import './projectSpecs.css'
import { Icons } from './Projects.jsx';

import { useParams } from "react-router-dom";
import projects from "../data/Projects.js";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Header, SocialMedia } from "./Home.jsx";
import { Navigation, Pagination } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';

function ImageSlider({ images }) {
    return (
        <Swiper
            modules={[Navigation, Pagination]}
            navigation
            pagination={{ clickable: true }}
            spaceBetween={15}
            slidesPerView={1}
            loop={true}
        >
            {images.map((image, index) => (
                <SwiperSlide key={index}>
                    <img src={image} alt={`Screenshot ${index + 1}`} />
                </SwiperSlide>
            ))}
        </Swiper>
    );
}

function ProjectSpecs() {
    const { id } = useParams();

    const project = projects.find(
        (project) => project.id === id
    );

    if (!project) {
        return <h1>Project not found</h1>;
    }

    return (
        <>
            <Header />
            <div className='total'>
                <div className="projectOverview">
                    <div className='image'>
                        <ImageSlider images={project.image} />
                        <div className="links">
                            <a className='sites' href={project.github}>GitHub</a>
                            {project.demo !== "" && (
                                <>
                                    <a> | </a>
                                    <a className='sites' href={project.demo}>Live Demo</a>
                                </>
                            )}
                        </div>
                    </div>
                    <div className="text">
                        <h1 className="projectTitle">{project.title}</h1>

                        <section className="projectSection">
                            <h2>About the Project</h2>
                            <p>{project.overview}</p>
                        </section>

                        <section className="projectSection">
                            <h2>Motivation</h2>
                            <p>{project.motivation}</p>
                        </section>

                        <section className="projectSection">
                            <h2>Tech Stack</h2>
                            <Icons languages={project.technologies} size={64} />
                        </section>
                    </div>
                </div>
            </div>
            <div className="footer">
                <SocialMedia />
            </div>
        </>
    );
}

export default ProjectSpecs;

