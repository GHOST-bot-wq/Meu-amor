import React from 'react';
import { motion } from 'framer-motion';

const CinematicButton = ({ label, onClick, delay = 0 }) => {
    // Animação de entrada do container do botão
    const containerVariants = {
        hidden: { opacity: 0, y: 15, scale: 0.95 },
        visible: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: {
                delay: delay,
                type: 'spring',
                stiffness: 80,
                damping: 15,
                duration: 1.0
            }
        }
    };

    // Física elástica e pulsação direta no botão (evita sombra esticada no container)
    const buttonVariants = {
        pulse: {
            scale: [1, 1.03, 1],
            boxShadow: [
                '0 4px 15px rgba(246, 159, 185, 0.25), 0 2px 5px rgba(74, 14, 35, 0.05)',
                '0 8px 25px rgba(246, 159, 185, 0.42), 0 3px 10px rgba(212, 175, 55, 0.15)',
                '0 4px 15px rgba(246, 159, 185, 0.25), 0 2px 5px rgba(74, 14, 35, 0.05)'
            ],
            transition: {
                duration: 2.2,
                repeat: Infinity,
                ease: 'easeInOut'
            }
        },
        hover: {
            scale: 1.04,
            boxShadow: '0 8px 25px rgba(246, 159, 185, 0.5), 0 3px 12px rgba(212, 175, 55, 0.25)',
            transition: { duration: 0.2 }
        },
        tap: { scale: 0.96 }
    };

    return (
        <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="w-full flex justify-center"
            style={{ marginTop: '20px' }}
        >
            <motion.button
                variants={buttonVariants}
                animate="pulse"
                whileHover="hover"
                whileTap="tap"
                className="btn-cinematic"
                onClick={onClick}
            >
                {/* Coração 3D vetorial com gradiente e sombreamento */}
                <svg className="btn-heart-3d" viewBox="0 0 24 24" width="22" height="22">
                    <defs>
                        <radialGradient id="buttonHeartGrad" cx="35%" cy="30%" r="65%">
                            <stop offset="0%" stopColor="#ffebf4" />
                            <stop offset="55%" stopColor="#ffd3e2" />
                            <stop offset="90%" stopColor="#f69fb9" />
                            <stop offset="100%" stopColor="#d85d88" />
                        </radialGradient>
                        <filter id="buttonHeartShadow" x="-10%" y="-10%" width="120%" height="120%">
                            <dropShadow dx="0" dy="1" stdDeviation="0.8" floodColor="#000000" floodOpacity="0.15" />
                        </filter>
                    </defs>
                    <path 
                        fill="url(#buttonHeartGrad)" 
                        filter="url(#buttonHeartShadow)"
                        d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" 
                    />
                </svg>
                <span>{label}</span>
            </motion.button>
        </motion.div>
    );
};

export default CinematicButton;
