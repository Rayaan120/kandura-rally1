import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { X, Maximize2 } from 'lucide-react';
import './Gallery.css';

const galleryImages = [
    { url: "https://images.unsplash.com/photo-1544829099-b141ab415ce6?q=80&w=2070&auto=format&fit=crop", caption: "Hypercar Lineup", size: "large", offsetY: 0 },
    { url: "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?q=80&w=2069&auto=format&fit=crop", caption: "Cockpit Details", size: "small", offsetY: 30 },
    { url: "https://images.unsplash.com/photo-1541443131876-44b03de101c5?q=80&w=2080&auto=format&fit=crop", caption: "Drift Arena Smoke", size: "tall", offsetY: -20 },
    { url: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?q=80&w=1964&auto=format&fit=crop", caption: "Custom Builds", size: "small", offsetY: 40 },
    { url: "https://images.unsplash.com/photo-1502877338535-766e1452684a?q=80&w=2072&auto=format&fit=crop", caption: "Night Scene Atmosphere", size: "wide", offsetY: -10 },
    { url: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=2083&auto=format&fit=crop", caption: "Community Energy", size: "small", offsetY: 20 }
];

// Interactive 3D Tilt Card
const TiltCard = ({ img, onClick, delay }) => {
    const cardRef = useRef(null);
    const [rotate, setRotate] = useState({ x: 0, y: 0 });

    const handleMouseMove = (e) => {
        if (!cardRef.current) return;
        const card = cardRef.current;
        const box = card.getBoundingClientRect();

        // Calculate mouse position relative to card center (-1 to 1)
        const x = (e.clientX - box.left - box.width / 2) / (box.width / 2);
        const y = (e.clientY - box.top - box.height / 2) / (box.height / 2);

        // Max rotation is 15deg
        setRotate({ x: -y * 15, y: x * 15 });
    };

    const handleMouseLeave = () => {
        setRotate({ x: 0, y: 0 });
    };

    return (
        <motion.div
            ref={cardRef}
            initial={{ opacity: 0, y: 50, rotateX: 20 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay }}
            className={`masonry-item ${img.size}`}
            style={{ transform: `translateY(${img.offsetY}px)` }}
            onClick={() => onClick(img)}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
        >
            <motion.div
                className="tilt-container"
                animate={{ rotateX: rotate.x, rotateY: rotate.y }}
                transition={{ type: "spring", stiffness: 400, damping: 30, mass: 0.8 }}
            >
                <div className="masonry-img-container">
                    <img
                        src={img.url}
                        alt={img.caption}
                        className="masonry-img"
                    />
                </div>
                <div className="masonry-overlay">
                    <Maximize2 size={32} strokeWidth={1} className="zoom-icon" />
                    <div className="masonry-caption">{img.caption}</div>
                </div>
            </motion.div>
        </motion.div>
    );
};

const Gallery = () => {
    const [lightboxOpen, setLightboxOpen] = useState(false);
    const [currentImage, setCurrentImage] = useState(null);
    const sectionRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start end", "end start"]
    });

    // Parallax the film strip based on scroll
    const xLeft = useTransform(scrollYProgress, [0, 1], ["0%", "-50%"]);
    const xRight = useTransform(scrollYProgress, [0, 1], ["-50%", "0%"]);

    const openLightbox = (img) => {
        setCurrentImage(img);
        setLightboxOpen(true);
        document.body.style.overflow = 'hidden';
    };

    const closeLightbox = () => {
        setLightboxOpen(false);
        document.body.style.overflow = 'auto';
    };

    return (
        <section className="section gallery-section" id="gallery" ref={sectionRef}>
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="section-header"
                >
                    <div className="section-pre-title">ZONE 03 // VISUALS</div>
                    <h2 className="section-title">PAST RALLY <br /><span className="text-glow-yellow">MOMENTS</span></h2>
                    <p className="section-subtitle">
                        Relive the adrenaline and community spirit from previous motorsports gatherings.
                    </p>
                </motion.div>

                {/* 3D Perspective Grid */}
                <div className="perspective-wrapper">
                    <div className="masonry-grid desktop-perspective">
                        {galleryImages.map((img, idx) => (
                            <TiltCard
                                key={idx}
                                img={img}
                                onClick={openLightbox}
                                delay={idx * 0.1}
                            />
                        ))}
                    </div>
                </div>
            </div>

            {/* Lightbox */}
            <AnimatePresence>
                {lightboxOpen && currentImage && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="lightbox-overlay"
                        onClick={closeLightbox}
                    >
                        <div className="lightbox-close" onClick={closeLightbox}>
                            <X size={32} className="close-btn-svg" />
                        </div>

                        {/* Cyperpunk framing around lightbox image */}
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0, rotateX: 45 }}
                            animate={{ scale: 1, opacity: 1, rotateX: 0 }}
                            exit={{ scale: 0.9, opacity: 0, y: 50 }}
                            transition={{ type: "spring", damping: 20, stiffness: 200 }}
                            className="lightbox-frame"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="cyber-corner tl"></div><div className="cyber-corner tr"></div>
                            <div className="cyber-corner bl"></div><div className="cyber-corner br"></div>

                            <img src={currentImage.url} alt={currentImage.caption} className="lightbox-img" />

                            <div className="lightbox-info-bar">
                                <span className="info-id">IMG_{currentImage.size.toUpperCase()}_0{galleryImages.indexOf(currentImage) + 1}</span>
                                <span className="info-caption">{currentImage.caption}</span>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Opposing Parallax Film Strips */}
            <div className="gallery-film-strips">
                <div className="film-strip-row">
                    <motion.div className="film-strip-track" style={{ x: xLeft }}>
                        {[...galleryImages, ...galleryImages].map((img, idx) => (
                            <div key={idx} className="film-strip-img" style={{ backgroundImage: `url(${img.url})` }}>
                                <div className="film-strip-overlay"></div>
                            </div>
                        ))}
                    </motion.div>
                </div>
                <div className="film-strip-row">
                    <motion.div className="film-strip-track" style={{ x: xRight }}>
                        {[...galleryImages, ...galleryImages].map((img, idx) => (
                            <div key={idx} className="film-strip-img" style={{ backgroundImage: `url(${galleryImages[galleryImages.length - 1 - (idx % galleryImages.length)].url})` }}>
                                <div className="film-strip-overlay"></div>
                            </div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Gallery;
