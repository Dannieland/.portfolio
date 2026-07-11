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
// @ts-ignore
import Footer from '../components/Footer';
// @ts-ignore

//techstack and project area
export default function Home() {
  const techStack = [
    {
      name: 'React',
      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg',
    },
    {
      name: 'TypeScript',
      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg',
    },
    {
      name: 'HTML',
      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg',
    },
    {
      name: 'CSS',
      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg',
    },
    {
      name: 'Node.js',
      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg',
    },
    {
      name: 'MongoDB',
      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg',
    },
  ];
  const personalProjects = [
    {
      title: 'Side Hustle',
      description: 'Side Hustle is a 3D Crazy Taxi style game where you deliver packages by following the guide arrow. This was made during a 48-hour Retro Game Jam event and won 2nd place in the Ziva category.',
      image: sidehustleImg,
      liveLink: 'https://kylethesre.itch.io/side-hustle',
      detailsLink: '#',
      showGithub: false,
    },
    {
      title: 'Forest Defender',
      description: 'Forest Defender is a 2D rogue-like game where you play as a little cat that gathers power-ups to defeat waves of enemies. This was made during a 48-hour Animal themed Game Jam event and won 2nd place in the Ziva category. This is my first experience with building a game.',
      image: forestImg,
      liveLink: 'https://kylethesre.itch.io/forestdefender',
      detailsLink: '#',
      showGithub: false,
    }
  ];
  const schoolProjects = [
    {
      title: 'Capstone Project',
      description: 'The capstone or final project for my Web Development degree program; the website showcases RESTful APIs that are executed using MongoDB Atlas.',
      image: capstoneprojectImg,
      liveLink: 'https://capstone-project-1rnz.onrender.com/api-docs/#/',
      detailsLink: 'https://github.com/Dannieland/web-420',
      showGithub: true,
    },
    {
      title: 'Bobs Computer Repair Shop',
      description: 'Bobs Computer Repair Shop project worked on by myself and two other developers. This project was built using the Full Stack.',
      image: bcrsImg,
      liveLink: 'https://bcrs-capstone.onrender.com/#/',
      detailsLink: '#',
      showGithub: false,
    },
    {
      title: 'Nodebucket Project',
      description: 'A full-stack application completed during my studies integrating front-end interfaces with robust backend architectures.',
      image: nodebucketImg,
      liveLink: 'https://nodebucket-kr7g.onrender.com/#/',
      detailsLink: 'https://github.com/Dannieland/nodebucket',
      showGithub: true,
    }
  ];
  return (
    <>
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
          <h3>I'm a Full Stack Developer</h3>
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
                Trained in the full stack, I like to focus on the front-end experience as I have a sharp eye for details that would create a fantastic user experience. All skills shown I have experience with.
              </p>
              <p>
                Currently I am a Case Management Analyst at a large company who is currently being up-skilled on LLM's and proper AI prompting. Due this upskilling I have experience working with Google Antigravity as an AI coding assistant. 
              </p>
              <p>
                In my spare time you can find me playing with my cats, stargazing, taking a walk, or playing board games with my friends.
              </p>
              {/* Tech stack pushed down with extra top margin for breathing room */}
              <div className="tech-stack" style={{ marginTop: '3.5rem' }}>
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
                        {project.showGithub && (
                          <a href={project.detailsLink} target="_blank" rel="noreferrer" className="btn btn-secondary">View on Github</a>
                        )}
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
                        {project.showGithub && (
                          <a href={project.detailsLink} target="_blank" rel="noreferrer" className="btn btn-secondary">View on Github</a>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </main>
      </div>
      {/* --- FOOTER --- */}
      <Footer />
    </>
  );
}