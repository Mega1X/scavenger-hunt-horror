import { useState, useEffect } from 'react';

const GlitchText = ({ text, interval = 3000 }) => {
  const [displayText, setDisplayText] = useState(text);
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890!@#$%^&*()';

  useEffect(() => {
    const glitch = () => {
      let iterations = 0;
      const originalText = text;
      
      const intervalId = setInterval(() => {
        setDisplayText(
          originalText
            .split('')
            .map((char, index) => {
              if (index < iterations) return originalText[index];
              return chars[Math.floor(Math.random() * chars.length)];
            })
            .join('')
        );

        if (iterations >= originalText.length) {
          clearInterval(intervalId);
        }
        iterations += 1 / 3;
      }, 30);
    };

    const loop = setInterval(glitch, interval);
    glitch(); // Initial run

    return () => clearInterval(loop);
  }, [text, interval]);

  return <span className="glitch-text">{displayText}</span>;
};

export default GlitchText;
