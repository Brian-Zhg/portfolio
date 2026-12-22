import { useState } from 'react'

import './App.css'
import temp from './assets/temp.webp';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';

//text and image for about me 
function AboutMe() {
  return (
    <div class='aboutMe'>
      <div className='profile'>
        <img src={temp} alt='headshot' />
        <SocialMedia />
      </div>
      <p>Hello ! <br />
        I'm currently a student at Hunter College studying CS and based in Brooklyn <br /><br />

        I'm passionate about building software that solves real-world problems and makes everyday life a little more convenient no matter the userbase.
        I enjoy the problem-solving aspect of programming and love seeing my ideas come to life with code.<br /><br />

        Outside of my coursework, I'm a fellow in CUNY Tech Prep, a competitive program focused on developing practical software engineering skills through hands-on projects, collaborative development, and industry mentorship.<br /><br />

        Previously, I interned as a Web Developer at PYE Education Center through the CUNY Career Launch program, where I developed and optimized websites using Django. I also worked as an Undergraduate Research Assistant at CUNY's
        TIER Lab under Professor Korpan, contributing to the Multi-Robot Navigation research group.<br /><br />


        When I'm not at my desk coding or cramming to finish assignments, I enjoy reading, 3D printing and modeling, spending time with family, and the occasional video game session.</p>
    </div>
  );
}

//Social media buttons at the bottom of about me 
function SocialMedia() {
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
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <h1>Brian Zhang</h1>
        <h2>Upcoming Software Engineer</h2>
      </div>
      <AboutMe />
    </>
  )
}

export default App
