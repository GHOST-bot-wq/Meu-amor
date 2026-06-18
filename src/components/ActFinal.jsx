import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const ActFinal = ({ onEnd }) => {
    const [step, setStep] = useState(0);

    const phrasesG1 = [
        "Daqui muitos anos talvez a gente não se lembre de todos os lugares que visitamos",
        "De todas as conversas que tivemos",
        "Ou de todos os presentes que trocamos",
        "Mas eu espero que você nunca esqueça uma coisa"
    ];

    const finalWords = [
        "Eu escolheria você",
        "Hoje",
        "Amanhã",
        "E em todas as minhas próximas versões de vida ❤️"
    ];

    useEffect(() => {
        if (step < phrasesG1.length) {
            // Cada frase da introdução final surge a cada 2.8s acumulando na tela
            const timer = setTimeout(() => {
                setStep(prev => prev + 1);
            }, 2800);
            return () => clearTimeout(timer);
        } else if (step === phrasesG1.length) {
            // Aguarda após a última frase acumulada e limpa a tela para o clímax
            const timer = setTimeout(() => {
                setStep(prev => prev + 1); // step = 5 (Clímax)
            }, 3500);
            return () => clearTimeout(timer);
        } else if (step === phrasesG1.length + 1) {
            // O Clímax fica por menos tempo e some
            const timer = setTimeout(() => {
                setStep(prev => prev + 1); // step = 6 (Grand Finale)
            }, 5500);
            return () => clearTimeout(timer);
        } else if (step === phrasesG1.length + 2) {
            // O Grand Finale com o coração. Aguarda e faz o fade-out final
            const timer = setTimeout(() => {
                setStep(prev => prev + 1); // step = 7 (Fading Out)
            }, 14000);
            return () => clearTimeout(timer);
        } else if (step === phrasesG1.length + 3) {
            const timer = setTimeout(() => {
                if (onEnd) onEnd();
            }, 2000);
            return () => clearTimeout(timer);
        }
    }, [step, phrasesG1.length, onEnd]);

    useEffect(() => {
        let heartbeatInterval;
        if (step === phrasesG1.length + 2) {
            heartbeatInterval = setInterval(() => {
                if ('vibrate' in navigator) {
                    try {
                        navigator.vibrate(40);
                        setTimeout(() => {
                            try { navigator.vibrate(30); } catch {}
                        }, 140);
                    } catch {}
                }
            }, 2500);
        }
        return () => clearInterval(heartbeatInterval);
    }, [step, phrasesG1.length]);

    const itemVariants = {
        hidden: { opacity: 0, y: 20, scale: 0.95, rotateX: 10, filter: 'blur(6px)' },
        visible: { 
            opacity: 1, 
            y: 0,
            scale: 1,
            rotateX: 0,
            filter: 'blur(0px)',
            transition: { duration: 0.8, ease: [0.34, 1.56, 0.64, 1] } 
        }
    };

    const dividerVariants = {
        hidden: { opacity: 0, scaleX: 0 },
        visible: {
            opacity: 1,
            scaleX: 1,
            transition: { duration: 1.5, ease: 'easeOut' }
        }
    };

    const Divisor = () => (
        <motion.div 
            className="act1-divisor"
            initial="hidden"
            animate="visible"
            variants={dividerVariants}
            style={{ margin: '8px auto' }}
        >
            <span className="divisor-line"></span>
            <span className="divisor-heart">♡</span>
            <span className="divisor-line"></span>
        </motion.div>
    );

    return (
        <motion.div 
            className="act-content act-final-wrapper"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
        >
            <div className="bg-final-image-wrapper">
                <motion.img 
                    src="/images/final.jpg" 
                    alt="Encerramento" 
                    className="bg-final-image"
                    initial={{ scale: 1.02, opacity: 0 }}
                    animate={{ 
                        scale: step >= phrasesG1.length + 3 ? 1.0 : 1.08,
                        opacity: step >= phrasesG1.length + 3 ? 0 : step === phrasesG1.length + 1 ? 0.35 : 0.65 
                    }}
                    transition={{ 
                        scale: { duration: 32, ease: 'linear' },
                        opacity: { duration: 2.5 }
                    }}
                    onError={(e) => { e.target.style.display = 'none'; }}
                />
                <div className="vignette" />
            </div>

            <div className="content-wrapper final-z-index">
                <AnimatePresence mode="wait">
                    {/* Bloco 1: Reflexão Acumulativa */}
                    {step <= phrasesG1.length && (
                        <motion.div 
                            key="g1-accumulative"
                            className="story-text-container-accumulative"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0, y: -15, transition: { duration: 1.2 } }}
                            style={{ gap: '16px' }}
                        >
                            {step >= 0 && (
                                <motion.p 
                                    className="story-text act1-text-ref"
                                    initial="hidden"
                                    animate="visible"
                                    variants={itemVariants}
                                >
                                    {phrasesG1[0]}
                                </motion.p>
                            )}

                            {step >= 1 && <Divisor />}

                            {step >= 1 && (
                                <motion.p 
                                    className="story-text act1-text-ref"
                                    initial="hidden"
                                    animate="visible"
                                    variants={itemVariants}
                                >
                                    {phrasesG1[1]}
                                </motion.p>
                            )}

                            {step >= 2 && <Divisor />}

                            {step >= 2 && (
                                <motion.p 
                                    className="story-text act1-text-ref"
                                    initial="hidden"
                                    animate="visible"
                                    variants={itemVariants}
                                >
                                    {phrasesG1[2]}
                                </motion.p>
                            )}

                            {step >= 3 && <Divisor />}

                            {step >= 3 && (
                                <motion.p 
                                    className="story-text act1-title-ref"
                                    initial="hidden"
                                    animate="visible"
                                    variants={itemVariants}
                                    style={{ fontSize: '22px' }}
                                >
                                    {phrasesG1[3]}
                                </motion.p>
                            )}
                        </motion.div>
                    )}

                    {/* Bloco 2: O Clímax */}
                    {step === phrasesG1.length + 1 && (
                        <motion.div
                            key="climax-group"
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10, transition: { duration: 1.0 } }}
                            transition={{ duration: 1.5 }}
                            className="story-text-container text-center"
                        >
                            <h2 className="climax-text text-white">
                                Em algum lugar do mundo existe alguém que agradece todos os dias porque você nasceu
                            </h2>
                            <h3 className="climax-subtext text-gold">Esse alguém sou eu 💗</h3>
                        </motion.div>
                    )}

                    {/* Bloco 3: Grand Finale */}
                    {step === phrasesG1.length + 2 && (
                        <motion.div
                            key="finale-group"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0, transition: { duration: 2.0 } }}
                            className="story-text-container text-center"
                        >
                            <motion.h1 
                                className="grand-birthday-title text-pink-gradient"
                                initial={{ opacity: 0, y: 15 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 1.5 }}
                            >
                                Feliz Aniversário Meu Amor
                            </motion.h1>

                            <div className="final-words">
                                {finalWords.map((word, idx) => (
                                    <motion.p
                                        key={idx}
                                        className={`final-word-item ${idx === 3 ? 'text-gold' : idx === 0 ? 'text-white' : 'text-pink-soft'}`}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 1.2 + (idx * 1.5), duration: 1.2 }}
                                    >
                                        {word}
                                    </motion.p>
                                ))}
                            </div>

                            <motion.div 
                                className="giant-heart-container"
                                initial={{ opacity: 0, scale: 0.5 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 7.2, type: 'spring', stiffness: 50 }}
                            >
                                <div className="giant-heart">💗</div>
                            </motion.div>

                            <motion.p 
                                id="finalThankYou" 
                                className="story-text text-gold-soft"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 8.8, duration: 1.8 }}
                            >
                                Obrigado por existir 💗
                            </motion.p>
                        </motion.div>
                    )}

                    {/* Bloco 4: Transição final */}
                    {step >= phrasesG1.length + 3 && (
                        <motion.div
                            key="black-screen-final"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 2.5 }}
                            className="black-curtain"
                        >
                            <p className="the-end-text">FIM</p>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </motion.div>
    );
};

export default ActFinal;
