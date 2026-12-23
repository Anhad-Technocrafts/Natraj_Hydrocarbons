import React, { useEffect } from 'react';

const AnimatedTimeline = () => {
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    const items = document.querySelectorAll('[data-animate]');
    items.forEach(item => observer.observe(item));

    return () => observer.disconnect();
  }, []);

  const containerStyle = {
    fontSize: '1.25rem',
    lineHeight: 1.6,
    maxWidth: '800px',
    // margin: '0 auto',
    // padding: '2rem 1rem',
    position: 'relative',
  };

  const headingStyle = {
    fontSize: '1.75rem',
    fontWeight: 700,
    marginBottom: '1rem',
  };
  const headingStyle2 = {
    fontSize: '1.5rem',
    fontWeight: 700,
    marginBottom: '1rem',
  };

  const textStyle = {
    marginBottom: '1.5rem',
  };

  const timelineStyle = {
    listStyle: 'none',
    paddingLeft: '2rem',
    margin: '2rem 0',
    position: 'relative',
  };

  const verticalLineStyle = {
    content: '""',
    position: 'absolute',
    left: '10px',
    top: 0,
    width: '2px',
    height: '100%',
    background: '#e0e0e0',
  };

  const getItemStyle = (isVisible) => ({
    position: 'relative',
    paddingLeft: '1.5rem',
    marginBottom: '2rem',
    fontWeight: 400,
    opacity: isVisible ? 1 : 0,
    transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
    transition: 'opacity 0.6s ease-out, transform 0.6s ease-out',
  });

  const dotStyle = {
    position: 'absolute',
    left: '-14px',
    top: '0.5em',
    width: '14px',
    height: '14px',
    background: 'linear-gradient(135deg, #2a9d8f, #00b4d8)',
    border: '2px solid white',
    borderRadius: '50%',
    boxShadow: '0 0 5px rgba(0,0,0,0.2)',
    zIndex: 1,
  };

  return (
    <div style={containerStyle}>
      <p style={headingStyle}>From One Reactor To A Continuous Line</p>
      <ul style={timelineStyle}>
        <div style={verticalLineStyle}></div>

        {[
          { year: '2022', text: 'We start with a single 10-tonne batch reactor.' },
          { year: '2025', text: 'Singapore’s Altirra Ventures, then called Rigel Capital, becomes our first outside investor.' },
          { year: '2025–26', text: 'Moyna grows to three batch reactors, two of 15 tonnes and one of 10.' },
          { year: 'Now', text: 'The continuous demo is running. We’re planning the first commercial plant.' },
        ].map((item, index) => (
          <li
            key={index}
            data-animate
            style={getItemStyle(false)}
            className="timeline-item"
          >
            <span style={dotStyle}></span>
            {item.year && <strong>{item.year}</strong>}
            {item.year && ' – '}
            {item.text}
          </li>
        ))}
      </ul>

    </div>
  );
};

export default AnimatedTimeline;
