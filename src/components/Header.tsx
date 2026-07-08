export default function Header()

// basic header code

{
  return (
    <header className="site-header">
      <div className="logo">
        <a href="/">Danielle Taplin</a>
      </div>
      <nav className="navigation">
        <a href="/intro-banner">Home</a>
        <a href="/about">About Me</a>
        <a href="/projects">Projects</a>
      </nav>
    </header>
  );
}