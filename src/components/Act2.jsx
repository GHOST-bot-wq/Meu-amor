import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import CinematicButton from './CinematicButton';

const Act2 = ({ nomeDela, onNext }) => {
    const [step, setStep] = useState(0);

    const phrases = [
        "Hoje não é apenas o seu aniversário",
        "Hoje é o dia em que o mundo ganhou o seu sorriso",
        "A sua risada 🌸",
        "O seu coração 💖",
        "O seu jeito de cuidar das pessoas 💗",
        "E sem saber também criou a pessoa que mudaria a minha vida"
    ];

    useEffect(() => {
        if (step < phrases.length) {
            const timer = setTimeout(() => {
                setStep(prev => prev + 1);
            }, 1800); // Ritmo rápido de 1.8s
            return () => clearTimeout(timer);
        }
    }, [step, phrases.length]);

    // Variantes elásticas de colagem
    const stickerVariants = {
        hidden: { 
            opacity: 0, 
            scale: 0.7, 
            y: 20, 
            rotate: (customRot) => customRot || 0,
            filter: 'blur(5px)' 
        },
        visible: {
            opacity: 1,
            scale: 1,
            y: 0,
            filter: 'blur(0px)',
            transition: {
                type: 'spring',
                stiffness: 100,
                damping: 12,
                duration: 0.8
            }
        }
    };

    const nameVariants = {
        hidden: { opacity: 0, scale: 0.8, y: 15, filter: 'blur(8px)' },
        visible: {
            opacity: 1,
            scale: 1,
            y: 0,
            filter: 'blur(0px)',
            transition: { 
                type: 'spring',
                stiffness: 120,
                damping: 14,
                duration: 1.0
            }
        }
    };

    // Fita Adesiva Washi Tape simulada
    const WashiTape = ({ rotate = 0, width = '70px', color = 'rgba(232, 160, 191, 0.35)' }) => (
        <div style={{
            position: 'absolute',
            top: '-8px',
            width: width,
            height: '14px',
            background: `linear-gradient(90deg, transparent, ${color}, transparent)`,
            borderLeft: '2px dashed rgba(255,255,255,0.4)',
            borderRight: '2px dashed rgba(255,255,255,0.4)',
            transform: `translateX(-50%) rotate(${rotate}deg)`,
            left: '50%',
            zIndex: 3
        }} />
    );

    return (
        <motion.div 
            className="act-content act-2-wrapper"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.8 } }}
        >
            <div className="content-wrapper" style={{ justifyContent: 'center', gap: '24px' }}>
                <h2 className="section-title" style={{ fontSize: '24px', marginBottom: '-8px' }}>Um Dia Especial ✨</h2>

                <div className="scrapbook-canvas" style={{
                    width: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '14px',
                    position: 'relative'
                }}>
                    {/* Bilhete 1 */}
                    {step >= 0 && (
                        <motion.div
                            custom={-2}
                            initial="hidden"
                            animate="visible"
                            variants={stickerVariants}
                            style={{
                                width: '92%',
                                maxWidth: '280px',
                                background: '#faf6eb',
                                border: '1px solid rgba(212, 175, 55, 0.25)',
                                boxShadow: '0 6px 15px rgba(0,0,0,0.08)',
                                borderRadius: '3px',
                                padding: '8px 12px',
                                position: 'relative'
                            }}
                        >
                            <WashiTape rotate={-3} width="80px" color="rgba(212, 175, 55, 0.25)" />
                            <p style={{ fontFamily: 'var(--font-text)', fontSize: '13.5px', color: '#4a0e23' }}>
                                {phrases[0]}
                            </p>
                        </motion.div>
                    )}

                    {/* Bilhete 2 */}
                    {step >= 1 && (
                        <motion.div
                            custom={1.5}
                            initial="hidden"
                            animate="visible"
                            variants={stickerVariants}
                            style={{
                                width: '92%',
                                maxWidth: '280px',
                                background: '#ffffff',
                                border: '1px solid rgba(246, 159, 185, 0.25)',
                                boxShadow: '0 6px 15px rgba(0,0,0,0.08)',
                                borderRadius: '3px',
                                padding: '8px 12px',
                                position: 'relative'
                            }}
                        >
                            <WashiTape rotate={2} width="90px" color="rgba(246, 159, 185, 0.3)" />
                            <p style={{ fontFamily: 'var(--font-text)', fontSize: '13px', color: '#701d42', lineHeight: '1.4' }}>
                                {phrases[1]}
                            </p>
                        </motion.div>
                    )}

                    {/* Tags Horizontais (A sua risada, O seu coração, O seu jeito...) */}
                    <div style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        justifyContent: 'center',
                        gap: '8px',
                        width: '100%',
                        maxWidth: '290px'
                    }}>
                        {/* Tag 1 */}
                        {step >= 2 && (
                            <motion.div
                                custom={-4}
                                initial="hidden"
                                animate="visible"
                                variants={stickerVariants}
                                style={{
                                    background: '#fff3f7',
                                    border: '1.5px dashed rgba(246, 159, 185, 0.6)',
                                    borderRadius: '16px',
                                    padding: '6px 12px',
                                    boxShadow: '0 4px 10px rgba(246, 159, 185, 0.1)'
                                }}
                            >
                                <span style={{ fontFamily: 'var(--font-text)', fontSize: '12.5px', color: '#4a0e23', fontWeight: 500 }}>
                                    {phrases[2]}
                                </span>
                            </motion.div>
                        )}

                        {/* Tag 2 */}
                        {step >= 3 && (
                            <motion.div
                                custom={3}
                                initial="hidden"
                                animate="visible"
                                variants={stickerVariants}
                                style={{
                                    background: '#fffcf6',
                                    border: '1.5px dashed rgba(235, 208, 131, 0.6)',
                                    borderRadius: '16px',
                                    padding: '6px 12px',
                                    boxShadow: '0 4px 10px rgba(235, 208, 131, 0.1)'
                                }}
                            >
                                <span style={{ fontFamily: 'var(--font-text)', fontSize: '12.5px', color: '#701d42', fontWeight: 500 }}>
                                    {phrases[3]}
                                </span>
                            </motion.div>
                        )}

                        {/* Tag 3 */}
                        {step >= 4 && (
                            <motion.div
                                custom={-2}
                                initial="hidden"
                                animate="visible"
                                variants={stickerVariants}
                                style={{
                                    background: '#f6faff',
                                    border: '1.5px dashed rgba(74, 118, 168, 0.35)',
                                    borderRadius: '16px',
                                    padding: '6px 12px',
                                    boxShadow: '0 4px 10px rgba(74, 118, 168, 0.08)'
                                }}
                            >
                                <span style={{ fontFamily: 'var(--font-text)', fontSize: '11.5px', color: '#4a0e23', fontWeight: 500 }}>
                                    {phrases[4]}
                                </span>
                            </motion.div>
                        )}
                    </div>

                    {/* Bilhete 6 */}
                    {step >= 5 && (
                        <motion.div
                            custom={-1}
                            initial="hidden"
                            animate="visible"
                            variants={stickerVariants}
                            style={{
                                width: '92%',
                                maxWidth: '280px',
                                background: '#faf6eb',
                                border: '1px solid rgba(212, 175, 55, 0.25)',
                                boxShadow: '0 6px 15px rgba(0,0,0,0.08)',
                                borderRadius: '3px',
                                padding: '8px 12px',
                                position: 'relative',
                                marginTop: '4px'
                            }}
                        >
                            <WashiTape rotate={-1} width="80px" color="rgba(212, 175, 55, 0.2)" />
                            <p style={{ fontFamily: 'var(--font-text)', fontSize: '13px', color: '#4a0e23', lineHeight: '1.4' }}>
                                {phrases[5]}
                            </p>
                        </motion.div>
                    )}

                    {/* Lacre Principal / Nome Dela */}
                    {step >= phrases.length && (
                        <motion.div
                            key="name-act"
                            initial="hidden"
                            animate="visible"
                            variants={nameVariants}
                            className="name-glow-wrapper flex-column align-center"
                            style={{ marginTop: '10px' }}
                        >
                            {/* Visual de Adesivo de Coração / Lacre Especial */}
                            <div style={{
                                background: 'linear-gradient(135deg, #fff 0%, #fff3f6 100%)',
                                border: '1.5px solid rgba(246, 159, 185, 0.45)',
                                borderRadius: '12px',
                                padding: '10px 24px',
                                boxShadow: '0 10px 25px rgba(246, 159, 185, 0.25)',
                                position: 'relative'
                            }}>
                                <h1 className="romantic-title" style={{ fontSize: '32px', margin: 0 }}>
                                    <span className="name-sparkle">{nomeDela}</span>
                                </h1>
                            </div>
                            
                            <CinematicButton label="Continuar 💗" onClick={onNext} delay={0.6} />
                        </motion.div>
                    )}
                </div>
            </div>
        </motion.div>
    );
};

export default Act2;
