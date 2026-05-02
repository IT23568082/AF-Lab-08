function Button({ children, variant = 'primary', size = 'medium', onClick, style }) {
  const baseStyle = {
    borderRadius: '8px',
    border: 'none',
    cursor: 'pointer',
    fontWeight: '600',
    transition: 'all 0.2s ease',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: 'inherit'
  };

  const variants = {
    primary: {
      backgroundColor: '#d4af37',
      color: '#111'
    },
    secondary: {
      backgroundColor: '#1a1a1a',
      color: 'white',
      border: '1px solid #333'
    },
    outline: {
      backgroundColor: 'transparent',
      color: '#d4af37',
      border: '2px solid #d4af37'
    },
    ghost: {
      backgroundColor: 'transparent',
      color: '#666'
    }
  };

  const sizes = {
    small: {
      padding: '0.5rem 1rem',
      fontSize: '0.875rem'
    },
    medium: {
      padding: '0.75rem 1.5rem',
      fontSize: '1rem'
    },
    large: {
      padding: '1rem 2rem',
      fontSize: '1.25rem'
    }
  };

  const combinedStyle = {
    ...baseStyle,
    ...variants[variant],
    ...sizes[size],
    ...style
  };

  return (
    <button 
      style={combinedStyle} 
      onClick={onClick}
      onMouseOver={(e) => {
        e.currentTarget.style.filter = 'brightness(1.1)';
        e.currentTarget.style.transform = 'translateY(-2px)';
      }}
      onMouseOut={(e) => {
        e.currentTarget.style.filter = 'none';
        e.currentTarget.style.transform = 'none';
      }}
    >
      {children}
    </button>
  );
}

export default Button;
