function Footer() {
  const footerStyle = {
    backgroundColor: '#080c14',
    color: '#888',
    padding: '3rem 2rem',
    marginTop: '4rem',
    borderTop: '1px solid #333'
  };

  const containerStyle = {
    maxWidth: '1200px',
    margin: '0 auto',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '1.5rem'
  };

  const socialLinksStyle = {
    display: 'flex',
    gap: '1.5rem',
    listStyle: 'none',
    margin: 0,
    padding: 0
  };

  const linkStyle = {
    color: '#d4af37',
    textDecoration: 'none',
    transition: 'opacity 0.2s'
  };

  return (
    <footer style={footerStyle}>
      <div style={containerStyle}>
        <div>
          <p style={{ margin: 0 }}>&copy; {new Date().getFullYear()} ChronoCraft. All rights reserved.</p>
        </div>
        <ul style={socialLinksStyle}>
          <li><a href="#" style={linkStyle}>Twitter</a></li>
          <li><a href="#" style={linkStyle}>GitHub</a></li>
          <li><a href="#" style={linkStyle}>LinkedIn</a></li>
          <li><a href="#" style={linkStyle}>Instagram</a></li>
        </ul>
      </div>
    </footer>
  );
}

export default Footer;
