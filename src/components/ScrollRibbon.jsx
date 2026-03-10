import React, { useEffect, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';

// This component creates the glowing SVG line that traces down the entire page.
const ScrollRibbon = () => {
    const [pageHeight, setPageHeight] = useState(0);

    useEffect(() => {
        // Measure total document roughly
        const updateHeight = () => {
            setPageHeight(document.documentElement.scrollHeight);
        };
        updateHeight();
        window.addEventListener('resize', updateHeight);
        return () => window.removeEventListener('resize', updateHeight);
    }, []);

    const { scrollYProgress } = useScroll();

    // Smooth the scroll progress so the line trails slightly behind the physical scroll
    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    // Simple zig-zag SVG path spanning a huge vertical height
    // In a real scenario, this coordinates with section offsets, but for a global effect this works perfectly.
    const svgHeight = Math.max(pageHeight, 4000);
    const pathData = `M 50 0 C 200 800, 900 1200, 50 2000 C -100 2800, 900 3200, 50 ${svgHeight}`;

    return (
        <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100vw',
            height: `${svgHeight}px`,
            pointerEvents: 'none',
            zIndex: 0, // Behind content, above base BG
            overflow: 'hidden'
        }}>
            <svg
                width="100%"
                height="100%"
                viewBox={`0 0 1000 ${svgHeight}`}
                preserveAspectRatio="none"
                style={{ opacity: 0.6 }}
            >
                {/* Base dim track */}
                <path
                    d={pathData}
                    fill="none"
                    stroke="rgba(255,221,0,0.05)"
                    strokeWidth="4"
                />

                {/* Glowing animated line tracking scroll */}
                <motion.path
                    d={pathData}
                    fill="none"
                    stroke="var(--color-yellow)"
                    strokeWidth="8"
                    strokeLinecap="round"
                    style={{
                        pathLength: smoothProgress,
                        filter: 'drop-shadow(0 0 15px rgba(255,221,0,0.8)) drop-shadow(0 0 30px rgba(255,221,0,0.4))'
                    }}
                />
            </svg>
        </div>
    );
};

export default ScrollRibbon;
