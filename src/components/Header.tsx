export default function Header()

// basic header code

{
  return (
    <header className="site-header">
      <div className="logo">
        <a href="/">Danielle Taplin</a>
      </div>
      <nav className="navigation">
        <a href="/">About Me</a>
        <a href="/projects">Projects</a>
        <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="nav-btn">
          Resume
        </a>
      </nav>
    </header>
  );
}