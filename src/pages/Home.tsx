export default function Home() 
{
  const bucketList = [
    'Travel', 'Eat', 'Snorkel', 'Scuba', 
    'Stargaze', 'Dance', 'Sing', 'Flourish'
  ];

  return (
    <div className="home-content">
      <section className="about-header">
        <h2>About Me</h2>
        <div className="my-photo">
          <img 
            src="/images/aboutme.jpg" 
            alt="Danielle Taplin" 
            className="about-image" 
          />
        </div>
      </section>

      <section className="main-content">
        <h4>What I hope to do</h4>
        <p>I have FINISH LATER</p>

        <h4>What I am doing</h4>
        <p>I am currently expanding my web development skills by building this updated portfolio with React and the Bun runtime. When I step away from the keyboard, you can usually find me hanging out with my cats.</p>

        <h4>My Bucket List</h4>
        <div className="bucket-list">
          {bucketList.map((item, index) => (
            <div className="grid-item" key={index}>{item}</div>
          ))}
        </div>
      </section>
      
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
            Check out my older <a href="https://nodebucket-kr7g.onrender.com/#/" className="project-link">Nodebucket Project</a> that I recently finished.
          </p>
        </div>
      </div>
    </div>
  );
}