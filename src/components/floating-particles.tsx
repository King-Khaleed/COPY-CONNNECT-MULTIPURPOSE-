"use client";

import { useEffect, useState } from 'react';
import styles from './floating-particles.module.css';

const FloatingParticles = () => {
    const [isClient, setIsClient] = useState(false)

    useEffect(() => {
        setIsClient(true)
    }, [])

    if (!isClient) {
        return null;
    }

    const particleCount = 25;
    const particles = Array.from({ length: particleCount }).map((_, i) => {
        const style = {
            '--particle-size': `${Math.random() * 5 + 2}px`,
            '--particle-duration': `${Math.random() * 10 + 10}s`,
            '--particle-delay': `${Math.random() * -20}s`,
            left: `${Math.random() * 100}%`,
        } as React.CSSProperties;
        return <div key={i} className={styles.particle} style={style} />;
    });

    return <div className={styles['particle-container']}>{particles}</div>;
};

export default FloatingParticles;
