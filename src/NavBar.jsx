function NavBar() {
  const navStyle = {
    padding: '1rem 2rem',
    backgroundColor: '#080c14',
    color: '#e0e0e0',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    boxShadow: '0 2px 10px rgba(0,0,0,0.3)',
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1000
  };

  const listStyle = {
    display: 'flex',
    gap: '2rem',
    listStyle: 'none',
    margin: 0,
    padding: 0
  };

  const linkStyle = {
    color: '#d4af37',
    textDecoration: 'none',
    fontWeight: '500',
    transition: 'color 0.3s ease'
  };

  return (
    <nav style={navStyle}>
      <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#d4af37' }}>ChronoCraft</div>
      <ul style={listStyle}>
        <li><a href="#" style={linkStyle}>Servicing</a></li>
        <li><a href="#" style={linkStyle}>Straps</a></li>
        <li><a href="#" style={linkStyle}>Valuation</a></li>
        <li><a href="#" style={linkStyle}>Status</a></li>
      </ul>
    </nav>
  );
}

export default NavBar;
