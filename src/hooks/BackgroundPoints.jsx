import { useMemo } from 'react';

export function ConstellationBackground({ count = 25 }) {
    const backgroundStyle = useMemo(() => {

        const gradients = Array.from({ length: count }).map(() => {

            const posX = Math.floor(Math.random() * 100);
            const posY = Math.floor(Math.random() * 100);
            
            const size = (Math.random() * (2.0 - 1.0) + 1.0).toFixed(1);
            
            return `radial-gradient(circle at ${posX}% ${posY}%, #eba0ac ${size}px, transparent ${size}px)`;

        });
        return{
            backgroundImage: gradients.join(', '),
        }
    }, [count]);

    return (
    <div 
      className="absolute inset-0 opacity-40 pointer-events-none bg-no-repeat"
      style={backgroundStyle}
    />
  );
}
