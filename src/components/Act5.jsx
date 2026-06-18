import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import CinematicButton from './CinematicButton';

const Act5 = ({ onNext }) => {
    const [step, setStep] = useState(0);

    const blocks = [
        { type: 'title', text: 'Se eu pudesse voltar no tempo' },
        { type: 'text', text: 'Eu voltaria apenas para te encontrar mais cedo' },
        { type: 'subtext', text: 'Para ter mais tempo com você\nMais conversas\nMais risadas\nMais abraços\nMais memórias' },
        { type: 'climax', text: 'Mais você' }
    ];

    useEffect(() => {
        if (step < blocks.length) {
            const isClimax = step === blocks.length - 1;
            const timer = setTimeout(() => {
                setStep(prev => prev + 1);
            }, isClimax ? 3000 : 2000);
            return () => clearTimeout(timer);
        }
    }, [step, blocks.length]);

    // Animação elástica sutil para o surgimento de textos
    const itemVariants = {
        hidden: { opacity: 0, y: 10, scale: 0.97, filter: 'blur(3px)' },
        visible: { 
            opacity: 1, 
            y: 0,
            scale: 1,
            filter: 'blur(0px)',
            transition: { duration: 0.6, ease: [0.34, 1.56, 0.64, 1] } 
        }
    };

    const BookDivisor = () => (
        <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '60px',
            margin: '8px auto',
            gap: '6px'
        }}>
            <span style={{ flexGrow: 1, height: '1px', background: 'linear-gradient(90deg, transparent, rgba(212, 175, 55, 0.3), transparent)' }}></span>
            <span style={{ fontSize: '10px', color: '#d4af37', opacity: 0.8 }}>♥</span>
            <span style={{ flexGrow: 1, height: '1px', background: 'linear-gradient(90deg, transparent, rgba(212, 175, 55, 0.3), transparent)' }}></span>
        </div>
    );

    // Estilos inline para o Livro de Romance 3D Aberto
    const bookContainerStyle = {
        position: 'relative',
        width: '320px',
        height: '390px',
        background: 'linear-gradient(135deg, #c78ca1 0%, #9e5b72 100%)', // Capa do livro
        borderRadius: '8px 12px 12px 8px',
        boxShadow: '0 20px 45px rgba(74, 14, 35, 0.28), inset -2px -2px 6px rgba(0,0,0,0.2), inset 2px 2px 6px rgba(255,255,255,0.2)',
        padding: '6px 6px 6px 12px', // Margem da capa
        display: 'flex',
        boxSizing: 'border-box',
        zIndex: 5
    };

    const leftPageStyle = {
        width: '50%',
        height: '100%',
        backgroundColor: '#fdfbf7',
        backgroundImage: 'radial-gradient(circle at 100% 50%, rgba(255, 255, 255, 0.9) 0%, rgba(253, 251, 247, 0.4) 100%)',
        padding: '24px 12px 20px 12px',
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        position: 'relative',
        borderRadius: '4px 0 0 4px',
        borderRight: '1px solid rgba(0, 0, 0, 0.08)',
        boxShadow: 'inset -15px 0 20px rgba(0, 0, 0, 0.04)',
        textAlign: 'center'
    };

    const rightPageStyle = {
        width: '50%',
        height: '100%',
        backgroundColor: '#fdfbf7',
        backgroundImage: 'radial-gradient(circle at 0% 50%, rgba(255, 255, 255, 0.9) 0%, rgba(253, 251, 247, 0.4) 100%)',
        padding: '24px 12px 20px 12px',
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        position: 'relative',
        borderRadius: '0 4px 4px 0',
        borderLeft: '1px solid rgba(0, 0, 0, 0.08)',
        boxShadow: 'inset 15px 0 20px rgba(0, 0, 0, 0.04)',
        textAlign: 'center'
    };

    const foldSeamStyle = {
        position: 'absolute',
        top: '6px',
        bottom: '6px',
        left: '50%',
        width: '16px',
        background: 'linear-gradient(to right, rgba(0,0,0,0.18) 0%, rgba(0,0,0,0) 45%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.18) 100%)',
        transform: 'translateX(-50%)',
        zIndex: 10,
        pointerEvents: 'none'
    };

    const bookmarkStyle = {
        position: 'absolute',
        top: '0',
        left: '50%',
        width: '10px',
        height: '80%',
        background: 'linear-gradient(to right, #f48ab0, #d85d88)',
        transform: 'translateX(-50%)',
        zIndex: 12,
        borderRadius: '0 0 5px 5px',
        boxShadow: '1px 2px 6px rgba(74, 14, 35, 0.25)',
        pointerEvents: 'none'
    };

    return (
        <motion.div 
            className="act-content act-5-wrapper"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.8 } }}
        >
            <div className="content-wrapper" style={{ justifyContent: 'center' }}>
                {/* Livro de Romance 3D Aberto */}
                <motion.div 
                    initial={{ opacity: 0, scale: 0.95, y: 15 }}
                    animate={{ 
                        opacity: 1, 
                        scale: 1, 
                        y: [0, -4, 0] 
                    }}
                    transition={{
                        opacity: { duration: 0.8 },
                        scale: { duration: 0.8 },
                        y: { duration: 5, repeat: Infinity, ease: "easeInOut" }
                    }}
                    style={bookContainerStyle}
                >
                    {/* Sombra da dobra central */}
                    <div style={foldSeamStyle} />
                    
                    {/* Fita marcadora de páginas */}
                    <div style={bookmarkStyle} />

                    {/* PÁGINA ESQUERDA */}
                    <div style={leftPageStyle}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', width: '100%' }}>
                            {/* Bloco 0 */}
                            {step >= 0 && (
                                <motion.p 
                                    className="story-text act1-title-ref"
                                    initial="hidden"
                                    animate="visible"
                                    variants={itemVariants}
                                    style={{ fontSize: '15.5px', lineHeight: '1.35', color: '#4a0e23' }}
                                >
                                    {blocks[0].text}
                                </motion.p>
                            )}

                            {/* Divisor */}
                            {step >= 1 && <BookDivisor />}

                            {/* Bloco 1 */}
                            {step >= 1 && (
                                <motion.p 
                                    className="story-text act1-text-ref"
                                    initial="hidden"
                                    animate="visible"
                                    variants={itemVariants}
                                    style={{ fontSize: '13px', lineHeight: '1.45', color: '#701d42' }}
                                >
                                    {blocks[1].text}
                                </motion.p>
                            )}
                        </div>
                    </div>

                    {/* PÁGINA DIREITA */}
                    <div style={rightPageStyle}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', width: '100%' }}>
                            {/* Bloco 2 */}
                            {step >= 2 && (
                                <motion.p 
                                    className="story-text act1-text-ref text-dark-soft"
                                    initial="hidden"
                                    animate="visible"
                                    variants={itemVariants}
                                    style={{ whiteSpace: 'pre-line', fontSize: '12.5px', lineHeight: '1.4', color: '#701d42' }}
                                >
                                    {blocks[2].text}
                                </motion.p>
                            )}

                            {/* Divisor */}
                            {step >= 3 && <BookDivisor />}

                            {/* Bloco 3 (Clímax) */}
                            {step >= 3 && (
                                <motion.p 
                                    className="story-text act1-title-ref-gold"
                                    initial="hidden"
                                    animate="visible"
                                    variants={itemVariants}
                                    style={{ fontSize: '20px', lineHeight: '1.3', color: '#d46a92', fontWeight: 600 }}
                                >
                                    {blocks[3].text}
                                </motion.p>
                            )}
                        </div>
                    </div>
                </motion.div>

                {/* Botão de Continuar */}
                {step >= blocks.length && (
                    <div style={{ width: '100%', marginTop: '16px' }}>
                        <CinematicButton label="Continuar 💗" onClick={onNext} delay={0.2} />
                    </div>
                )}
            </div>
        </motion.div>
    );
};

export default Act5;
