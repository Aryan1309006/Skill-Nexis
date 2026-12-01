// Footer component for the React Blog UI project
function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="footer" className="blog-footer">
      <div className="container footer-content">
        <p className="footer-title">DevNotes Blog</p>
        <p className="footer-text">
          A beginner-friendly React blog interface powered by local JSON data.
        </p>
        <p className="footer-copy">
          &copy; {currentYear} Aryan Patil. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
