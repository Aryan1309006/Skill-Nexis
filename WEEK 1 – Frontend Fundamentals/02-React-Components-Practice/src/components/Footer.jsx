// Reusable Footer component with copyright, navigation links, and social links
function Footer({ brandName = "ComponentLab", navLinks = [], socialLinks = [] }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          <p className="footer-brand">{brandName}</p>
          <p className="footer-copy">
            &copy; {currentYear} Aryan Patil. Built for React practice.
          </p>
        </div>

        {/* Footer Navigation */}
        <div className="footer-group">
          <h4>Navigation</h4>
          <ul>
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Social Links */}
        <div className="footer-group">
          <h4>Connect</h4>
          <ul>
            {socialLinks.map((social) => (
              <li key={social.label}>
                <a href={social.url} target="_blank" rel="noreferrer">
                  {social.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
