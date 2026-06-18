import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Dados e mensagens dos 5 cartões postais de memórias
const cardPositions = [
    { id: 1, rotate: -4, photo: '/images/foto1.jpg', caption: 'O dia em que te conheci foi um dos mais felizes da minha vida' },
    { id: 2, rotate: 3, photo: '/images/foto2.jpg', caption: 'Voce transformou um dia comum em uma lembrança que nunca vou esquecer' },
    { id: 3, rotate: -3, photo: '/images/foto3.jpg', caption: 'Nesse dia eu precebi o quanto você e importante pra mim' },
    { id: 4, rotate: 4, photo: '/images/foto4.jpg', caption: 'Um pequeno momento que me mostrou oque e a verdadeira felicidade' },
    { id: 5, rotate: -2, photo: '/images/foto5.jpg', caption: 'Esse foi um dos dia em que mais fui felz ao seu lado' }
];

const playSparkleSound = () => {
    try {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (!AudioContext) return;
        const ctx = new AudioContext();
        
        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.12, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 1.2);
        
        const delay = ctx.createDelay();
        delay.delayTime.value = 0.15;
        const delayGain = ctx.createGain();
        delayGain.gain.value = 0.3;
        
        delay.connect(delayGain);
        delayGain.connect(delay);
        
        const now = ctx.currentTime;
        const freqs = [523.25, 659.25, 783.99, 1046.50]; // Arpejo de harpa/cristal
        
        freqs.forEach((freq, index) => {
            const osc = ctx.createOscillator();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, now + index * 0.08);
            
            const oscGain = ctx.createGain();
            oscGain.gain.setValueAtTime(0.08, now + index * 0.08);
            oscGain.gain.exponentialRampToValueAtTime(0.0001, now + index * 0.08 + 0.6);
            
            osc.connect(oscGain);
            oscGain.connect(gain);
            
            osc.start(now + index * 0.08);
            osc.stop(now + index * 0.08 + 0.7);
        });
        
        gain.connect(ctx.destination);
        gain.connect(delay);
        delayGain.connect(ctx.destination);
    } catch (e) {
        console.error("Falha ao tocar som de cristal:", e);
    }
};

const PostalCardVerso = ({ label }) => (
    <div className="postal-back-card" style={{
        width: '100%',
        height: '100%',
        backgroundColor: '#faf6eb', // Papel envelhecido
        border: '1px solid rgba(212, 175, 55, 0.25)',
        borderRadius: '8px',
        padding: '12px',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        boxShadow: 'inset 0 0 10px rgba(0,0,0,0.06)',
        boxSizing: 'border-box'
    }}>
        {/* Selo postal romântico */}
        <div style={{
            position: 'absolute',
            top: '8px',
            right: '8px',
            width: '32px',
            height: '38px',
            backgroundColor: '#ffdae5',
            border: '2px dashed #f69fb9',
            borderRadius: '2px',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            fontSize: '16px'
        }}>
            ❤️
        </div>

        {/* Carimbo postal clássico */}
        <div style={{
            position: 'absolute',
            top: '18px',
            right: '48px',
            width: '32px',
            height: '32px',
            border: '1px solid rgba(74, 14, 35, 0.25)',
            borderRadius: '50%',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            fontSize: '8px',
            color: 'rgba(74, 14, 35, 0.4)',
            transform: 'rotate(-15deg)',
            fontFamily: 'monospace'
        }}>
            LOVE
        </div>

        {/* Linhas de correio aéreo */}
        <div style={{
            position: 'absolute',
            top: '8px',
            left: '8px',
            fontSize: '8px',
            fontFamily: 'monospace',
            color: 'rgba(74, 14, 35, 0.35)',
            letterSpacing: '1px'
        }}>
            BY AIR MAIL
        </div>

        {/* Linhas de endereço simuladas */}
        <div style={{
            marginTop: 'auto',
            width: '65%',
            display: 'flex',
            flexDirection: 'column',
            gap: '6px'
        }}>
            <div style={{ height: '1px', backgroundColor: 'rgba(74, 14, 35, 0.15)', width: '100%' }} />
            <div style={{ height: '1px', backgroundColor: 'rgba(74, 14, 35, 0.15)', width: '90%' }} />
            <div style={{ height: '1px', backgroundColor: 'rgba(74, 14, 35, 0.15)', width: '80%' }} />
        </div>
        
        {/* Identificador no canto */}
        <div style={{
            position: 'absolute',
            bottom: '10px',
            right: '12px',
            fontFamily: 'var(--font-title)',
            fontStyle: 'italic',
            fontSize: '12px',
            color: '#4a0e23',
            fontWeight: 600
        }}>
            {label}
        </div>
    </div>
);

const Act3 = ({ onNext }) => {
    const [openedCards, setOpenedCards] = useState([]);
    const [activeCard, setActiveCard] = useState(null);
    const [isFlipped, setIsFlipped] = useState(false);
    const [typewriterText, setTypewriterText] = useState("");
    const [isPoemPlaying, setIsPoemPlaying] = useState(false);
    const [poemStep, setPoemStep] = useState(0);

    const isAllOpened = openedCards.length === cardPositions.length;

    // Typewriter effect para o cartão postal flipado
    useEffect(() => {
        if (!activeCard || !isFlipped) return;
        
        const fullCaption = cardPositions.find(c => c.id === activeCard)?.caption || "";
        setTypewriterText("");
        
        let i = 0;
        const speed = 45;
        const interval = setInterval(() => {
            if (i < fullCaption.length) {
                setTypewriterText(prev => prev + fullCaption.charAt(i));
                i++;
            } else {
                clearInterval(interval);
            }
        }, speed);

        return () => clearInterval(interval);
    }, [activeCard, isFlipped]);

    // Controla o atraso do flip ao expandir o cartão postal
    useEffect(() => {
        if (activeCard) {
            setIsFlipped(false);
            const timer = setTimeout(() => {
                setIsFlipped(true);
            }, 600);
            return () => clearTimeout(timer);
        }
    }, [activeCard]);

    const handleCardClick = (id) => {
        playSparkleSound();
        setActiveCard(id);
        if (!openedCards.includes(id)) {
            setOpenedCards(prev => [...prev, id]);
        }
    };

    const handleFinalEnvelopeClick = () => {
        playSparkleSound();
        setIsPoemPlaying(true);
        setPoemStep(0);
        
        // Sequenciador das frases finais com pausas
        setTimeout(() => setPoemStep(1), 2800);
        setTimeout(() => setPoemStep(2), 5600);
        setTimeout(() => setPoemStep(3), 8400);
        setTimeout(() => {
            onNext(); // Manda para o próximo ato
        }, 12200);
    };

    return (
        <motion.div 
            className="act-content act-3-wrapper"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 1.2 } }}
        >
            <div className="content-wrapper" style={{ height: '100%', justifyContent: 'flex-start', paddingTop: '16px' }}>
                <h2 className="section-title" style={{ fontSize: '28px' }}>Esses são os nossos momentos ✨</h2>
                <p className="section-subtitle" style={{ fontSize: '13px', marginTop: '4px', textTransform: 'none', letterSpacing: '0.5px' }}>
                    {isAllOpened ? 'O envelope final secreto foi liberado... Toque nele 💌' : 'Toque nos cartões postais para revelar nossas memórias 💌'}
                </p>

                {/* Mesa de Cartões Postais Responsiva em Grade */}
                <div className="garden-area" style={{ 
                    width: '100%', 
                    maxHeight: '52vh', 
                    display: 'flex', 
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginTop: '20px'
                }}>
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(2, 1fr)',
                        gap: '16px 12px',
                        width: '100%',
                        maxWidth: '320px',
                        justifyItems: 'center',
                        alignItems: 'center'
                    }}>
                        {cardPositions.map((card) => {
                            const isOpened = openedCards.includes(card.id);

                            return (
                                <motion.div
                                    key={card.id}
                                    whileTap={{ scale: 0.95 }}
                                    style={{
                                        cursor: 'pointer',
                                        gridColumn: card.id === 5 ? 'span 2' : 'auto' // O card 5 fica centralizado ocupando as 2 colunas!
                                    }}
                                    onClick={() => handleCardClick(card.id)}
                                >
                                    <motion.div
                                        animate={{ rotate: card.rotate }}
                                        style={{
                                            width: '135px',
                                            height: '96px',
                                            boxShadow: '0 8px 20px rgba(0, 0, 0, 0.25)',
                                            borderRadius: '6px',
                                            overflow: 'hidden'
                                        }}
                                    >
                                        {isOpened ? (
                                            /* Cartão Aberto (Foto real com borda branca vintage) */
                                            <div style={{
                                                width: '100%',
                                                height: '100%',
                                                backgroundColor: '#fff',
                                                padding: '4px',
                                                boxSizing: 'border-box'
                                            }}>
                                                <img 
                                                    src={card.photo} 
                                                    alt="Miniatura" 
                                                    style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '2px' }} 
                                                />
                                            </div>
                                        ) : (
                                            /* Cartão Fechado (Verso do Cartão Postal) */
                                            <PostalCardVerso label={`#${card.id}`} />
                                        )}
                                    </motion.div>
                                </motion.div>
                            );
                        })}
                    </div>

                    {/* Cartão Postal / Envelope Especial Dourado de Encerramento */}
                    <AnimatePresence>
                        {isAllOpened && (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.4, y: 15 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.5 }}
                                transition={{ type: 'spring', stiffness: 50, damping: 11 }}
                                style={{
                                    marginTop: '20px',
                                    zIndex: 20
                                }}
                            >
                                <motion.div
                                    className="golden-envelope-card"
                                    onClick={handleFinalEnvelopeClick}
                                    whileTap={{ scale: 0.95 }}
                                    animate={{ 
                                        scale: [1, 1.04, 1],
                                        boxShadow: [
                                            '0 4px 15px rgba(235, 208, 131, 0.35)',
                                            '0 8px 25px rgba(235, 208, 131, 0.55), 0 4px 10px rgba(246, 159, 185, 0.25)',
                                            '0 4px 15px rgba(235, 208, 131, 0.35)'
                                        ]
                                    }}
                                    transition={{ duration: 2.2, repeat: Infinity }}
                                    style={{
                                        width: '180px',
                                        height: '125px',
                                        background: 'linear-gradient(135deg, #ffeaa7 0%, #d4af37 60%, #b38f19 100%)',
                                        border: '1px solid rgba(255, 255, 255, 0.45)',
                                        borderRadius: '10px',
                                        cursor: 'pointer',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        justifyContent: 'center',
                                        alignItems: 'center',
                                        position: 'relative',
                                        boxShadow: '0 10px 25px rgba(212, 175, 55, 0.35), inset 0 1px 3px rgba(255, 255, 255, 0.6)'
                                    }}
                                >
                                    {/* Aba triangular simulada do envelope 3D */}
                                    <svg style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '50%', pointerEvents: 'none' }} viewBox="0 0 180 62">
                                        <path d="M0,0 L90,45 L180,0 Z" fill="rgba(255, 255, 255, 0.16)" stroke="rgba(212, 175, 55, 0.3)" strokeWidth="1" />
                                    </svg>

                                    {/* Lacre de cera rosa luxuoso com coração */}
                                    <div style={{
                                        position: 'absolute',
                                        top: '45px',
                                        left: '50%',
                                        transform: 'translate(-50%, -50%)',
                                        width: '38px',
                                        height: '38px',
                                        borderRadius: '50%',
                                        background: 'radial-gradient(circle, #fbc2eb 0%, #e87ba8 70%, #c43e72 100%)',
                                        boxShadow: '0 4px 10px rgba(74, 14, 35, 0.3), inset 0 2px 4px rgba(255, 255, 255, 0.4)',
                                        display: 'flex',
                                        justifyContent: 'center',
                                        alignItems: 'center',
                                        fontSize: '18px',
                                        color: '#fff',
                                        border: '1.5px solid rgba(255, 255, 255, 0.3)',
                                        zIndex: 5
                                    }}>
                                        ♥
                                    </div>

                                    {/* Texto elegante inferior */}
                                    <div style={{
                                        position: 'absolute',
                                        bottom: '12px',
                                        fontFamily: 'var(--font-title)',
                                        fontStyle: 'italic',
                                        fontSize: '10.5px',
                                        color: '#4a0e23',
                                        fontWeight: 700,
                                        letterSpacing: '1.5px',
                                        textShadow: '0 1px 2px rgba(255, 255, 255, 0.5)',
                                        zIndex: 4
                                    }}>
                                        PARA O MEU AMOR
                                    </div>
                                </motion.div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>

            {/* Modal de Cartão Postal com Efeito Flip 3D (Otimizado em Tamanho no Mobile) */}
            <AnimatePresence>
                {activeCard && (
                    <div className="polaroid-overlay" onClick={() => setActiveCard(null)}>
                        <motion.div 
                            className="overlay-blur-bg"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                        />
                        
                        <div 
                            className="postal-card-3d-container"
                            style={{
                                perspective: '1500px',
                                zIndex: 10005,
                                width: '85vw',
                                maxWidth: '310px',
                                height: '430px',
                                display: 'flex',
                                justifyContent: 'center',
                                alignItems: 'center'
                            }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <motion.div
                                style={{
                                    width: '100%',
                                    height: '100%',
                                    transformStyle: 'preserve-3d',
                                    position: 'relative'
                                }}
                                animate={{ rotateY: isFlipped ? 180 : 0 }}
                                transition={{ type: 'spring', stiffness: 75, damping: 13 }}
                            >
                                {/* Lado Trás (O Envelope Fechado) */}
                                <div style={{
                                    position: 'absolute',
                                    width: '100%',
                                    height: '100%',
                                    backfaceVisibility: 'hidden',
                                    WebkitBackfaceVisibility: 'hidden',
                                    zIndex: isFlipped ? 1 : 2
                                }}>
                                    <PostalCardVerso label={`Lembrança #${activeCard}`} />
                                </div>

                                {/* Lado Frente (A Foto + Legenda) */}
                                <div style={{
                                    position: 'absolute',
                                    width: '100%',
                                    height: '100%',
                                    backfaceVisibility: 'hidden',
                                    WebkitBackfaceVisibility: 'hidden',
                                    transform: 'rotateY(180deg)',
                                    backgroundColor: '#ffffff',
                                    borderRadius: '8px',
                                    padding: '10px 10px 18px 10px',
                                    boxShadow: '0 15px 45px rgba(0, 0, 0, 0.4)',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    border: '1.5px solid rgba(212, 175, 55, 0.35)',
                                    boxSizing: 'border-box',
                                    zIndex: isFlipped ? 2 : 1
                                }}>
                                    {/* Enquadramento da foto 9:16 vertical real com zoom de 1.05 */}
                                    <div style={{
                                        width: '100%',
                                        height: '76%',
                                        overflow: 'hidden',
                                        borderRadius: '4px',
                                        backgroundColor: '#faf6eb'
                                    }}>
                                        <img 
                                            src={cardPositions.find(c => c.id === activeCard).photo} 
                                            alt="Foto do Casal" 
                                            style={{ 
                                                width: '100%', 
                                                height: '100%', 
                                                objectFit: 'cover',
                                                objectPosition: 'center center',
                                                scale: '1.05'
                                            }} 
                                        />
                                    </div>
                                    <div style={{
                                        fontFamily: 'var(--font-title)',
                                        fontStyle: 'italic',
                                        fontSize: '13.5px',
                                        color: '#4a0e23',
                                        textAlign: 'center',
                                        padding: '10px 4px 0 4px',
                                        lineHeight: '1.35',
                                        flexGrow: 1,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        minHeight: '40px'
                                    }}>
                                        {typewriterText}
                                    </div>
                                    <button 
                                        className="btn-close-expanded" 
                                        style={{ marginTop: '8px', padding: '5px 16px', fontSize: '11.5px' }}
                                        onClick={() => setActiveCard(null)}
                                    >
                                        Fechar Lembrança 💗
                                    </button>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                )}
            </AnimatePresence>

            {/* Poema Final de Clímax (Tela Preta) */}
            <AnimatePresence>
                {isPoemPlaying && (
                    <motion.div 
                        className="black-curtain"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 1.5 }}
                        style={{ zIndex: 99999, display: 'flex', flexDirection: 'column', padding: '24px' }}
                    >
                        <div className="content-wrapper" style={{ justifyContent: 'center' }}>
                            <AnimatePresence mode="wait">
                                {poemStep === 0 && (
                                    <motion.p 
                                        key="step-0"
                                        className="story-text text-white"
                                        style={{ fontSize: '20px', lineHeight: '1.6', fontWeight: 400 }}
                                        initial={{ opacity: 0, y: 15 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -15 }}
                                        transition={{ duration: 1.2 }}
                                    >
                                        Eu guardei a mais importante para o final ❤️
                                    </motion.p>
                                )}
                                {poemStep === 1 && (
                                    <motion.p 
                                        key="step-1"
                                        className="story-text text-white-soft"
                                        style={{ fontSize: '18px', lineHeight: '1.6' }}
                                        initial={{ opacity: 0, y: 15 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -15 }}
                                        transition={{ duration: 1.2 }}
                                    >
                                        Entre todas as lembranças que tenho
                                    </motion.p>
                                )}
                                {poemStep === 2 && (
                                    <motion.p 
                                        key="step-2"
                                        className="story-text text-white-soft"
                                        style={{ fontSize: '18px', lineHeight: '1.6' }}
                                        initial={{ opacity: 0, y: 15 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -15 }}
                                        transition={{ duration: 1.2 }}
                                    >
                                        A minha favorita é saber que você existe
                                    </motion.p>
                                )}
                                {poemStep === 3 && (
                                    <motion.p 
                                        key="step-3"
                                        className="story-text text-gold"
                                        style={{ fontSize: '24px', lineHeight: '1.5', padding: '0 8px' }}
                                        initial={{ opacity: 0, scale: 0.95 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{ duration: 1.5 }}
                                    >
                                        Porque a melhor coisa que me aconteceu foi ter conhecido você 🌹
                                    </motion.p>
                                )}
                            </AnimatePresence>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
};

export default Act3;
