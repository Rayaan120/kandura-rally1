import React, { useEffect, useState } from 'react';
import './CustomCursor.css';

const CustomCursor = () => {
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [isHovering, setIsHovering] = useState(false);
    const [trails, setTrails] = useState([]);

    useEffect(() => {
        const updatePosition = (e) => {
            setPosition({ x: e.clientX, y: e.clientY });

            // Add trail point
            setTrails((prevPoints) => {
                const newPoints = [...prevPoints, { x: e.clientX, y: e.clientY, id: Date.now() }];
                if (newPoints.length > 15) {
                    return newPoints.slice(newPoints.length - 15);
                }
                return newPoints;
            });
        };

        const handleMouseOver = (e) => {
            if (e.target.tagName.toLowerCase() === 'a' ||
                e.target.tagName.toLowerCase() === 'button' ||
                e.target.closest('.glass-card') ||
                e.target.closest('.interactive')) {
                setIsHovering(true);
            } else {
                setIsHovering(false);
            }
        };

        window.addEventListener('mousemove', updatePosition);
        window.addEventListener('mouseover', handleMouseOver);

        // Cleanup trail points over time to create fading effect when mouse stops
        const trailCleanup = setInterval(() => {
            setTrails((prev) => {
                if (prev.length > 0) {
                    return prev.slice(1);
                }
                return prev;
            });
        }, 50);

        return () => {
            window.removeEventListener('mousemove', updatePosition);
            window.removeEventListener('mouseover', handleMouseOver);
            clearInterval(trailCleanup);
        };
    }, []);

    // Don't show custom cursor on mobile touch devices
    if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) {
        return null;
    }

    return (
        <>
            <div
                className={`custom-cursor-dot ${isHovering ? 'hovering' : ''}`}
                style={{ left: `${position.x}px`, top: `${position.y}px` }}
            />
            <div
                className={`custom-cursor-ring ${isHovering ? 'hovering' : ''}`}
                style={{ left: `${position.x}px`, top: `${position.y}px` }}
            />
            {/* Svg trail */}
            <svg className="cursor-trail-svg">
                <polyline
                    points={trails.map(p => `${p.x},${p.y}`).join(' ')}
                    fill="none"
                    stroke="var(--color-yellow)"
                    strokeWidth="2"
                    strokeDasharray="4 4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    opacity="0.6"
                    filter="drop-shadow(0 0 4px rgba(250, 204, 21, 0.8))"
                />
            </svg>
        </>
    );
};

export default CustomCursor;
