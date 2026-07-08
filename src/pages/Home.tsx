export default function Home() {
  const bucketList = [
    'Travel', 'Eat', 'Snorkel', 'Scuba', 
    'Stargaze', 'Dance', 'Sing', 'Flourish'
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
        <h3>Aspiring Web Developer</h3>
      </div>

      {/* --- STICKY HEADER  --- */}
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
        
        {/* ABOUT ME SECTION */}
        <section id="about" className="page-section">
          <div className="about-header">
            <h2>About</h2>
          </div>
            <p></p>
          <h4>What I hope to do</h4>
          <p>
            After finishing my degree at Bellevue University, I hope to leverage my ten years of customer service experience to transition into a role as an HR Analyst or Data Systems Analyst. I am passionate about combining my technical skills with data analysis to build better workplace systems.
          </p>

          <h4>What I am doing</h4>
          <p>
            I am currently expanding my web development skills by building this updated portfolio with React and the Bun runtime. When I step away from the keyboard, you can usually find me hanging out with my cats, Anise and Onigiri. GAME DEVELOPMENT
          </p>

          <h4>My Bucket List</h4>
          <div className="bucket-list">
            {bucketList.map((item, index) => (
              <div className="grid-item" key={index}>{item}</div>
            ))}
          </div>
        </section>
      
        {/* PROJECTS SECTION */}
        <section id="projects" className="page-section">
          <h2>Projects & Skills</h2>
          
          <div className="flex">
            <div className="card">
              <div className="card-title"><u>What I know</u></div>
              <div className="card-content">
                <p>I am knowledgeable in HTML, CSS, JavaScript, and React. I have also dabbled in Atlas, MongoDB, and previous Node.js projects.</p>
              </div>
            </div>

            <div className="card">
              <div className="card-title"><u>What I'm Learning</u></div>
              <div className="card-content">
                <p>I am currently exploring TypeScript, advanced JavaScript, and modern APIs to build cleaner, faster applications.</p>
              </div>
            </div>
          </div>

          <div className="card project-card">
            <div className="card-title"><u>Currently working on</u></div>
            <div className="card-content">
              <p>
                Check out my older <a href="https://nodebucket-kr7g.onrender.com/#/" className="project-link" target="_blank" rel="noreferrer">Nodebucket Project</a> that I recently finished.
              </p>
            </div>
          </div>
        </section>

      </main>
    </div>
  );
}