import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import CinematicButton from './CinematicButton';

const Act6 = ({ onNext }) => {
    const [step, setStep] = useState(0);

    const blocks = [
        "Você não faz ideia do quanto já me ajudou",
        "Do quanto já me fez sorrir\nDo quanto já me fez sentir amado\nDo quanto já deixou a minha vida mais leve",
        "E talvez você nem perceba",
        "Algumas das minhas melhores lembranças têm você nelas 💗"
    ];

    useEffect(() => {
        if (step < blocks.length) {
            const timer = setTimeout(() => {
                setStep(prev => prev + 1);
            }, 2200);
            return () => clearTimeout(timer);
        }
    }, [step, blocks.length]);

    // Variantes elásticas de mola ao surgir
    const ticketVariants = {
        hidden: { 
            opacity: 0, 
            y: -30, 
            scale: 0.8,
            filter: 'blur(5px)' 
        },
        visible: {
            opacity: 1,
            y: 0,
            scale: 1,
            filter: 'blur(0px)',
            transition: {
                type: 'spring',
                stiffness: 95,
                damping: 12,
                duration: 0.8
            }
        }
    };

    return (
        <motion.div 
            className="act-content act-6-wrapper"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.8 } }}
        >
            <div className="content-wrapper" style={{ justifyContent: 'flex-start', paddingTop: '20px' }}>
                <h2 className="section-title" style={{ fontSize: '24px', marginBottom: '10px' }}>Alguns bilhetes que preparei ✨</h2>
                
                {/* Varal com Linha e Laços nas pontas */}
                <div style={{
                    width: '90%',
                    height: '2px',
                    background: 'linear-gradient(90deg, transparent 0%, #ebd083 30%, #ebd083 70%, transparent 100%)',
                    position: 'relative',
                    margin: '30px auto 10px auto',
                    display: 'flex',
                    justifyContent: 'space-around'
                }}>
                    {/* Laço de Lírio Rosa esquerdo simulado */}
                    <div style={{ position: 'absolute', left: '10%', top: '-6px', fontSize: '12px', color: 'var(--pink-dark)' }}>🌸</div>
                    {/* Laço de Lírio Rosa direito simulado */}
                    <div style={{ position: 'absolute', right: '10%', top: '-6px', fontSize: '12px', color: 'var(--pink-dark)' }}>🌸</div>

                    {/* Bilhete 1 (Esquerda) */}
                    {step >= 0 && (
                        <motion.div
                            initial="hidden"
                            animate="visible"
                            variants={ticketVariants}
                            style={{
                                width: '130px',
                                height: '115px',
                                position: 'relative',
                                marginTop: '10px',
                                transformOrigin: 'top center'
                            }}
                        >
                            <motion.div
                                animate={{ rotate: [-2.5, 2.5, -2.5] }}
                                transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
                                style={{
                                    width: '100%',
                                    height: '100%',
                                    background: '#faf6eb',
                                    border: '1px solid rgba(212, 175, 55, 0.28)',
                                    boxShadow: '0 8px 18px rgba(0, 0, 0, 0.1)',
                                    borderRadius: '3px',
                                    padding: '10px 8px',
                                    boxSizing: 'border-box',
                                    transformOrigin: 'top center',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                    position: 'relative'
                                }}
                            >
                                {/* Prendedor Dourado Detalhado */}
                                <div style={{
                                    position: 'absolute',
                                    top: '-14px',
                                    left: '50%',
                                    transform: 'translateX(-50%)',
                                    width: '8px',
                                    height: '18px',
                                    backgroundColor: '#ffeaa7',
                                    borderRadius: '1.5px',
                                    border: '1px solid #ebd083',
                                    boxShadow: '0 2px 4px rgba(0,0,0,0.12)',
                                    zIndex: 10
                                }}>
                                    {/* Linha do prendedor */}
                                    <div style={{ width: '100%', height: '1px', background: '#bfa032', marginTop: '6px' }} />
                                </div>
                                
                                <p style={{
                                    fontFamily: 'var(--font-text)',
                                    fontSize: '11.5px',
                                    color: '#4a0e23',
                                    lineHeight: '1.45',
                                    textAlign: 'center',
                                    fontWeight: 400
                                }}>
                                    {blocks[0]}
                                </p>
                            </motion.div>
                        </motion.div>
                    )}

                    {/* Bilhete 2 (Direita) */}
                    {step >= 1 && (
                        <motion.div
                            initial="hidden"
                            animate="visible"
                            variants={ticketVariants}
                            style={{
                                width: '130px',
                                height: '115px',
                                position: 'relative',
                                marginTop: '10px',
                                transformOrigin: 'top center'
                            }}
                        >
                            <motion.div
                                animate={{ rotate: [2.5, -2.5, 2.5] }}
                                transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
                                style={{
                                    width: '100%',
                                    height: '100%',
                                    background: '#faf6eb',
                                    border: '1px solid rgba(212, 175, 55, 0.28)',
                                    boxShadow: '0 8px 18px rgba(0, 0, 0, 0.1)',
                                    borderRadius: '3px',
                                    padding: '10px 8px',
                                    boxSizing: 'border-box',
                                    transformOrigin: 'top center',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                    position: 'relative'
                                }}
                            >
                                {/* Prendedor Dourado Detalhado */}
                                <div style={{
                                    position: 'absolute',
                                    top: '-14px',
                                    left: '50%',
                                    transform: 'translateX(-50%)',
                                    width: '8px',
                                    height: '18px',
                                    backgroundColor: '#ffeaa7',
                                    borderRadius: '1.5px',
                                    border: '1px solid #ebd083',
                                    boxShadow: '0 2px 4px rgba(0,0,0,0.12)',
                                    zIndex: 10
                                }}>
                                    <div style={{ width: '100%', height: '1px', background: '#bfa032', marginTop: '6px' }} />
                                </div>
                                
                                <p style={{
                                    fontFamily: 'var(--font-text)',
                                    fontSize: '9.5px',
                                    color: '#701d42',
                                    lineHeight: '1.4',
                                    textAlign: 'center',
                                    fontWeight: 300,
                                    whiteSpace: 'pre-line'
                                }}>
                                    {blocks[1]}
                                </p>
                            </motion.div>
                        </motion.div>
                    )}
                </div>

                {/* Bloco 3 e Clímax com colagem física na base */}
                <div style={{
                    width: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    marginTop: '120px',
                    gap: '16px'
                }}>
                    {step >= 2 && (
                        <motion.p
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            style={{
                                fontFamily: 'var(--font-text)',
                                fontSize: '14px',
                                color: '#4a0e23',
                                fontStyle: 'italic',
                                fontWeight: 400
                            }}
                        >
                            {blocks[2]}
                        </motion.p>
                    )}

                    {/* Bloco 4 (Bilhete de colagem física com washi tape rosa) */}
                    {step >= 3 && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 15, rotate: -1.5 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            transition={{ type: 'spring', stiffness: 100, damping: 13 }}
                            className="w-full flex justify-center"
                            style={{ maxWidth: '290px', position: 'relative' }}
                        >
                            {/* Fita Adesiva Washi Tape rosa por cima */}
                            <div style={{
                                position: 'absolute',
                                top: '-8px',
                                width: '85px',
                                height: '14px',
                                background: 'linear-gradient(90deg, transparent, rgba(232, 160, 191, 0.45), transparent)',
                                borderLeft: '2.5px dashed rgba(255,255,255,0.4)',
                                borderRight: '2.5px dashed rgba(255,255,255,0.4)',
                                transform: 'translateX(-50%) rotate(2deg)',
                                left: '50%',
                                zIndex: 3
                            }} />

                            <div 
                                className="glow-card-react" 
                                style={{ 
                                    padding: '14px 18px', 
                                    borderRadius: '4px', // Formato de bilhete retangular rasgado
                                    border: '1px solid rgba(246, 159, 185, 0.35)',
                                    background: '#ffffff',
                                    boxShadow: '0 8px 20px rgba(246, 159, 185, 0.18)'
                                }}
                            >
                                <p className="highlight-text text-gold-dark" style={{ fontSize: '14px', lineHeight: '1.4', color: '#d46a92' }}>
                                    {blocks[3]}
                                </p>
                            </div>
                        </motion.div>
                    )}
                    
                    {/* Texto informativo antes do botão */}
                    {step >= blocks.length && (
                        <motion.p
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1, duration: 0.6 }}
                            style={{
                                fontFamily: 'var(--font-title)',
                                fontSize: '15.5px',
                                color: 'var(--pink-dark)',
                                fontStyle: 'italic',
                                fontWeight: 600,
                                marginTop: '14px',
                                marginBottom: '-4px',
                                textShadow: '0 1px 3px rgba(212, 106, 146, 0.1)'
                            }}
                        >
                            Preparei uma carta para você 💗
                        </motion.p>
                    )}
                    
                    {/* Botão de abrir carta */}
                    {step >= blocks.length && (
                        <div style={{ width: '100%', marginTop: '4px' }}>
                            <CinematicButton label="Abrir Minha Carta 💗" onClick={onNext} delay={0.2} />
                        </div>
                    )}
                </div>
            </div>
        </motion.div>
    );
};

export default Act6;
