function Testimonial({ quote, name, photo, role }) {
  const containerStyle = {
    backgroundColor: '#0a0a0a',
    padding: '2.5rem',
    borderRadius: '20px',
    border: '1px solid #333',
    maxWidth: '500px',
    position: 'relative',
    margin: '2rem auto'
  };

  const quoteStyle = {
    fontSize: '1.1rem',
    fontStyle: 'italic',
    color: '#eee',
    lineHeight: '1.8',
    marginBottom: '2rem',
    position: 'relative'
  };

  const userStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem'
  };

  const photoStyle = {
    width: '60px',
    height: '60px',
    borderRadius: '50%',
    objectFit: 'cover',
    border: '2px solid #d4af37'
  };

  return (
    <div style={containerStyle}>
      <div style={quoteStyle}>
        <span style={{ fontSize: '3rem', position: 'absolute', top: '-1.5rem', left: '-1rem', opacity: 0.2, color: '#d4af37' }}>&ldquo;</span>
        {quote}
      </div>
      <div style={userStyle}>
        <img 
          src={photo} 
          alt={name} 
          style={photoStyle} 
          onError={(e) => {
            e.target.src = 'https://ui-avatars.com/api/?name=' + encodeURIComponent(name) + '&background=d4af37&color=111';
          }}
        />
        <div>
          <h4 style={{ margin: 0, color: 'white' }}>{name}</h4>
          <p style={{ margin: 0, color: '#666', fontSize: '0.9rem' }}>{role}</p>
        </div>
      </div>
    </div>
  );
}

export default Testimonial;
