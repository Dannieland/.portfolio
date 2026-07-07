export default function Footer() 


{
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="site-footer">
      <p>&copy; {currentYear} Danielle Taplin. Built with React & Bun.</p>
      <div className="social-links">
        <a href="https://linkedin.com" target="_blank" rel="noreferrer">LinkedIn</a>
        <a href="https://github.com" target="_blank" rel="noreferrer">GitHub</a>
      </div>
    </footer>
  );
}