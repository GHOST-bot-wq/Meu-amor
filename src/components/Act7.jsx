import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import CinematicButton from './CinematicButton';

const Act7 = ({ assinatura, onNext, onOpenStart }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [typewriterText, setTypewriterText] = useState("");
    const [isDoneWriting, setIsDoneWriting] = useState(false);
    const textContainerRef = useRef(null);

    const cartaTexto = `Hoje não é apenas o dia em que você faz aniversário

Hoje é o dia em que nasceu uma das pessoas mais importantes da minha vida

Entre bilhões de pessoas no mundo a vida me deu a oportunidade de conhecer você

E isso sempre será um dos maiores presentes que eu já recebi

Você transformou dias comuns em lembranças especiais

Trouxe sorrisos em momentos difíceis

Fez meu coração encontrar conforto

Fez a vida ficar mais bonita

Seu sorriso ilumina meus dias

Seu abraço me faz sentir em casa

Sua presença torna tudo melhor

Hoje eu não quero apenas te desejar felicidade

Quero agradecer

Obrigado por existir

Obrigado por ser exatamente quem você é

Obrigado por cada conversa

Cada risada

Cada abraço

Cada momento que guardarei para sempre no meu coração

Eu desejo que sua vida seja cheia de paz

Cheia de amor

Cheia de sonhos realizados

Porque você merece tudo de mais bonito que este mundo pode oferecer

E acima de tudo quero que você nunca esqueça uma coisa

Você é profundamente amada

Você é importante

Você é especial

E se eu pudesse escolher mil vezes com quem dividir a minha vida

Eu escolheria você em todas elas

Feliz Aniversário Meu Amor 💗`;

    const handleOpen = () => {
        if (isOpen) return;
        setIsOpen(true);
        if (onOpenStart) onOpenStart();

        setTimeout(() => {
            startTypewriter();
        }, 1200);
    };

    const startTypewriter = () => {
        let i = 0;
        const speed = 55;
        
        const interval = setInterval(() => {
            if (i < cartaTexto.length) {
                const char = cartaTexto.charAt(i);
                setTypewriterText(prev => prev + char);
                
                if (char !== ' ' && char !== '\n' && i % 4 === 0) {
                    if ('vibrate' in navigator) {
                        try { navigator.vibrate(10); } catch {}
                    }
                }
                
                i++;

                if (textContainerRef.current) {
                    const el = textContainerRef.current;
                    el.scrollTop = el.scrollHeight;
                }
            } else {
                clearInterval(interval);
                setIsDoneWriting(true);
            }
        }, speed);
    };

    return (
        <motion.div 
            className="act-content act-7-wrapper"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 1.0 } }}
        >
            <div className="content-wrapper flex-column justify-center">
                <AnimatePresence>
                    {!isOpen && (
                        <motion.div
                            initial={{ opacity: 1 }}
                            exit={{ opacity: 0, height: 0, marginBottom: 0, transition: { duration: 0.6 } }}
                            className="text-center"
                        >
                            <h2 className="section-title">Uma Mensagem Para Você</h2>
                            <p className="section-subtitle">Toque no envelope para abri-lo</p>
                        </motion.div>
                    )}
                </AnimatePresence>

                <div className="envelope-wrapper" onClick={handleOpen}>
                    <div className={`envelope ${isOpen ? 'open' : ''}`}>
                        <div className="flap top-flap" />
                        <div className="flap left-flap" />
                        <div className="flap right-flap" />
                        <div className="pocket" />
                        
                        <div className="letter" id="letter">
                            <div className="letter-inner" ref={textContainerRef}>
                                {/* Borda interna decorativa e luxuosa para o papel de carta */}
                                <div className="letter-border-frame">
                                    <h3 className="letter-title">Feliz Aniversário Meu Amor 💗</h3>
                                    <div className="letter-text">
                                        {typewriterText}
                                    </div>
                                    
                                    <div className={`letter-signature ${isDoneWriting ? 'visible' : ''}`}>
                                        <p>Com todo o meu amor</p>
                                        <p className="handwritten">{assinatura}</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="wax-seal">
                            <div className="seal-heart">💗</div>
                        </div>
                    </div>
                </div>

                <AnimatePresence>
                    {isDoneWriting && (
                        <div style={{ width: '100%', marginTop: '20px' }}>
                            <CinematicButton label="Seguir para o Encerramento 💗" onClick={onNext} delay={0.2} />
                        </div>
                    )}
                </AnimatePresence>
            </div>
        </motion.div>
    );
};

export default Act7;
