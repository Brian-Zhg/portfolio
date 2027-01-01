import { useState } from 'react'

import './home.css'
import temp from '../assets/temp.webp';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import { Link } from "react-router-dom";


//header with links
export function Header() {
  return (
    <div className='header'>
      <div className='name'>
        <h1>Brian Zhang</h1>
        <h2>Aspiring Software Engineer</h2>
      </div>
      <div id='links'>
        <Link to='/'>Home </Link>
        <Link to='/Projects'>Projects </Link>
        <Link to='/Shenanigans'>3d Shenanigans </Link>
        <a href={"/public/resume.pdf"} target="_blank" rel="noopener noreferrer">
          Resume
        </a>
      </div>
    </div>
  )
}

//text and image for about me 
function AboutMe() {
  return (
    <div className='aboutMe'>
      <div className='profile'>
        <img src={temp} alt='headshot' />
          <SocialMedia />
      </div>
      <p>Hello ! <br />
        I'm currently a student at Hunter College studying CS and based in Brooklyn <br /><br />

        I'm passionate about building software that solves real-world problems and makes everyday life a little more convenient no matter the userbase.
        I enjoy the problem-solving aspect of programming and love seeing my ideas come to life with code.<br /><br />

        Outside of my coursework, I'm a CUNY Tech Prep fellow developing practical software engineering skills through collaborative projects. Previously,
        I worked as a Web Developer at PYE Education Center and as an Undergraduate Research Assistant in CUNY's TIER Lab, contributing to the Multi-Robot Navigation research group under Professor Korpan.<br /><br />


        When I'm not at my desk coding or cramming to finish assignments, I enjoy reading, 3D printing and modeling, spending time with family, and the occasional video game session.</p>
    </div>
  );
}

//Social media buttons at the bottom of about me 
export function SocialMedia() {
  return (
    <div className="socialMedia">
      <a href="https://github.com/Brian-Zhg" target="_blank" rel="noreferrer">
        <FaGithub />
      </a>

      <a href="https://www.linkedin.com/in/brian-zhang27/" target="_blank" rel="noreferrer">
        <FaLinkedin />
      </a>

      <a
        href="https://mail.google.com/mail/?view=cm&to=brianz12705@gmail.com"
        target="_blank"
        rel="noopener noreferrer"
      >
        <FaEnvelope />
      </a>
    </div>
  );
}

//main function 
function Home() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Header />
      <div className='divider'>
        <AboutMe />
      </div>

    </>
  )
}

export default Home
