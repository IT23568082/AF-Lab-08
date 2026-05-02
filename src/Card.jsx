function Card({ image, title, description }) {
  const cardStyle = {
    backgroundColor: '#0a0a0a',
    borderRadius: '16px',
    overflow: 'hidden',
    boxShadow: '0 4px 20px rgba(0,0,0,0.2)',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
    maxWidth: '350px',
    border: '1px solid #333',
    cursor: 'pointer'
  };

  const contentStyle = {
    padding: '1.5rem'
  };

  const imageStyle = {
    width: '100%',
    height: '200px',
    objectFit: 'cover'
  };

  return (
    <div 
      style={cardStyle}
      onMouseOver={(e) => {
        e.currentTarget.style.transform = 'translateY(-10px)';
        e.currentTarget.style.boxShadow = '0 10px 30px rgba(212, 175, 55, 0.15)';
      }}
      onMouseOut={(e) => {
        e.currentTarget.style.transform = 'none';
        e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.2)';
      }}
    >
      <img 
        src={image} 
        alt={title} 
        style={imageStyle} 
        onError={(e) => {
          e.target.src = 'https://placehold.co/600x400/1a1a1a/d4af37?text=ChronoCraft';
        }}
      />
      <div style={contentStyle}>
        <h3 style={{ margin: '0 0 0.75rem 0', color: 'white' }}>{title}</h3>
        <p style={{ margin: 0, color: '#aaa', lineHeight: '1.6' }}>{description}</p>
      </div>
    </div>
  );
}

export default Card;
