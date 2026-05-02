function Banner({ title, subtitle, backgroundImage, ctaText }) {
  const bannerStyle = {
    position: 'relative',
    height: '400px',
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
    color: 'white',
    backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(${backgroundImage})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    borderRadius: '24px',
    margin: '2rem 0',
    overflow: 'hidden'
  };

  const contentStyle = {
    zIndex: 1,
    padding: '2rem'
  };

  return (
    <div style={bannerStyle}>
      <div style={contentStyle}>
        <h1 style={{ fontSize: '3rem', margin: '0 0 1rem 0', fontWeight: '800' }}>{title}</h1>
        <p style={{ fontSize: '1.25rem', margin: '0 0 2rem 0', opacity: 0.9 }}>{subtitle}</p>
        <button style={{
          padding: '1rem 2.5rem',
          fontSize: '1.1rem',
          fontWeight: 'bold',
          backgroundColor: '#d4af37',
          color: '#111',
          border: 'none',
          borderRadius: '50px',
          cursor: 'pointer',
          transition: 'transform 0.2s'
        }}
        onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
        onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
        >
          {ctaText}
        </button>
      </div>
    </div>
  );
}

export default Banner;
