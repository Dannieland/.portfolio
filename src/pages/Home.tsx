// =====================================================================
// IMAGE IMPORTS
// imgs are in the src/images folder; they must be imported
// use @ts-ignore to stop TypeScript from throwing a "Cannot find module" error
// =====================================================================

// @ts-ignore
import forestImg from '../images/forestdefender.jpg'; 

// @ts-ignore
import sidehustleImg from '../images/sidehustle.jpg'; 

// @ts-ignore
import nodebucketImg from '../images/nodebucket.jpg'; 

// @ts-ignore
import capstoneprojectImg from '../images/capstoneproject.jpg';

// @ts-ignore
import bcrsImg from '../images/bcrs.jpg';

//techstack and project area
export default function Home() {
  const techStack = [
    {
      name: 'React',
      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg',
    },
    {
      name: 'JavaScript',
      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg',
    },
    {
      name: 'HTML',
      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg',
    },
    {
      name: 'CSS',
      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg',
    },
  ];

  const personalProjects = [
    {
      title: 'To-Do App',
      description: 'An upcoming productivity application that will feature a robust task management system. Currently in the planning phase, this project will be fully developed and added to the portfolio soon.',
      image: '/images/todo-placeholder.jpg', // <-- Still using placeholder URL
      liveLink: '#',
      detailsLink: '#',
    },
    {
      title: 'Side Hustle',
      description: 'A game developed during a fast-paced Game Jam event. Built entirely from scratch under a strict time limit, this project challenged my rapid prototyping, design, and coding skills under pressure.',
      image: sidehustleImg, // Uses the imported image above
      liveLink: 'https://kylethesre.itch.io/side-hustle',
      detailsLink: '#',
    },
    {
      title: 'Forest Defender',
      description: 'An engaging Game Jam game where players must strategically defend the wilderness. Created over a single weekend, showcasing my ability to deliver a playable and creative experience quickly.',
      image: forestImg,
      liveLink: 'https://kylethesre.itch.io/forestdefender',
      detailsLink: '#',
    }
  ];

  const schoolProjects = [
    {
      title: 'Capstone Project',
      description: 'The capstone or final project for my Web Development degree program; the website showcases RESTful APIs that are executed using MongoDB Atlas.',
      image: capstoneprojectImg,
      liveLink: 'https://capstone-project-1rnz.onrender.com/api-docs/#/',
      detailsLink: 'https://github.com/Dannieland/web-420',
    },
    {
      title: 'Bobs Computer Repair Shop',
      description: 'Bobs Computer Repair Shop project worked on by myself and two other developers. This project was built using the Full Stack.',
      image: bcrsImg,
      liveLink: 'https://bcrs-capstone.onrender.com/#/',
      detailsLink: '#',
    },
    {
      title: 'Nodebucket Project',
      description: 'A full-stack application completed during my studies integrating front-end interfaces with robust backend architectures.',
      image: nodebucketImg,
      liveLink: 'https://nodebucket-kr7g.onrender.com/#/',
      detailsLink: 'https://github.com/Dannieland/nodebucket',
    }
  ];

  return (
    <div className="portfolio-container">
      {/* --- BACKGROUND STARS --- */}
      <div className="sky-layer">
        <div className="star" style={{ top: '10%', left: '20%', width: '2px', height: '2px' }}></div>
        <div className="star" style={{ top: '30%', left: '80%', width: '3px', height: '3px' }}></div>
        <div className="star" style={{ top: '80%', left: '20%', width: '2px', height: '2px' }}></div>
        <div className="star" style={{ top: '60%', left: '30%', width: '3px', height: '3px' }}></div>
        <div className="star" style={{ top: '40%', left: '40%', width: '2px', height: '2px' }}></div>
        <div className="star" style={{ top: '70%', left: '10%', width: '3px', height: '3px' }}></div>
        <div className="star" style={{ top: '60%', left: '90%', width: '2px', height: '2px' }}></div>
      </div>

      {/* --- INTRO BANNER --- */}
      <div id="home" className="intro-banner">
        <h1>Hey, I'm Danielle</h1>
        <h3>Web Developer</h3>
      </div>

      {/* --- STICKY HEADER --- */}
      <header className="site-header">
        <div className="logo">
          <a href="#about">DT</a>
        </div>
        <nav className="navigation">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
        </nav>
      </header>

      {/* --- MAIN SCROLLING CONTENT --- */}
      <main className="main-content">
        <div className="content-wrapper">

          {/* ABOUT ME SECTION */}
          <section id="about" className="page-section">
            <div className="about-header">
              <h2>About</h2>
            </div>

            <p>
              Hey there! I'm Danielle and as of 2026 I am actively building modern websites using React as well as partcipating in bi-weekly Game Jams where I work with a small group of developers to submit a game within 48 hours.
              Trained in the full stack, I like to focus on the front-end experience as I have a sharp eye for details that would create a fantastic user experience. 
            </p>
            <p>
              Currently I am a Case Management Analyst at a large company who is currently being up-skilled on LLM's and proper AI prompting. Due this upskilling I have experience working with Google Antigravity as an AI coding assistant. 
            </p>
            <p>
              In my spare time you can find me playing with my cats, taking a walk, or playing board games with my friends.
            </p>

            <div className="tech-stack">
              {techStack.map((tech, index) => (
                <div className="tech-item" key={index}>
                  <img src={tech.icon} alt={tech.name} className="tech-icon" />
                  <span className="tech-name">{tech.name}</span>
                </div>
              ))}
            </div>
          </section>

          {/* PROJECTS SECTION */}
          <section id="projects" className="page-section">
            <h2>Projects</h2>

            {/* Personal Projects Category */}
            <h3 className="project-category-title">Personal Projects</h3>
            <div className="cinematic-list">
              {personalProjects.map((project, index) => (
                <div className="cinematic-card" key={index}>
                  {/* Image Background */}
                  <img src={project.image} alt={project.title} className="cinematic-image" />
                  <div className="cinematic-gradient"></div>
                  
                  {/* Floating Glass Content Box over the image */}
                  <div className="cinematic-glass-box">
                    <h4>{project.title}</h4>
                    <p>{project.description}</p>
                    <div className="cinematic-buttons">
                      <a href={project.liveLink} target="_blank" rel="noreferrer" className="btn btn-primary">Live Website</a>
                      <a href={project.detailsLink} className="btn btn-secondary">Learn More</a>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* School Projects Category */}
            <h3 className="project-category-title" style={{ marginTop: '5rem' }}>School Projects</h3>
            <div className="cinematic-list">
              {schoolProjects.map((project, index) => (
                <div className="cinematic-card" key={index}>
                  {/* Image Background */}
                  <img src={project.image} alt={project.title} className="cinematic-image" />
                  <div className="cinematic-gradient"></div>
                  
                  {/* Floating Glass Content Box over the image */}
                  <div className="cinematic-glass-box">
                    <h4>{project.title}</h4>
                    <p>{project.description}</p>
                    <div className="cinematic-buttons">
                      <a href={project.liveLink} target="_blank" rel="noreferrer" className="btn btn-primary">Live Website</a>
                      <a href={project.detailsLink} className="btn btn-secondary">Learn More</a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
          </section>

        </div>
      </main>
    </div>
  );
}