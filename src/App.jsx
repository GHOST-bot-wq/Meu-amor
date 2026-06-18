import React, { useState, useEffect, useRef } from 'react';
import { AnimatePresence } from 'framer-motion';
import BackgroundEffects from './components/BackgroundEffects';
import Act1 from './components/Act1';
import Act2 from './components/Act2';
import Act3 from './components/Act3';
import Act5 from './components/Act5';
import Act6 from './components/Act6';
import Act7 from './components/Act7';
import ActFinal from './components/ActFinal';

const CONFIG = {
    nomePadrao: "Meu Amor",
    assinaturaPadrao: "Leonardo ❤️",
    volumeMusica: 0.35,
    volumeCartaAumentado: 0.55
};

function App() {
    const [act, setAct] = useState(1);
    const [isMuted, setIsMuted] = useState(false);
    const [audioStarted, setAudioStarted] = useState(false);
    
    const audioElRef = useRef(null);
    const audioCtxRef = useRef(null);
    const masterGainRef = useRef(null);
    const delayNodeRef = useRef(null);
    const proceduralIntervalRef = useRef(null);

    const [nomeDela, setNomeDela] = useState(CONFIG.nomePadrao);
    const [assinatura, setAssinatura] = useState(CONFIG.assinaturaPadrao);

    useEffect(() => {
        const urlParams = new URLSearchParams(window.location.search);
        const urlNome = urlParams.get('nome');
        const urlDe = urlParams.get('de');
        
        if (urlNome) setNomeDela(urlNome);
        if (urlDe) setAssinatura(urlDe);

        audioElRef.current = new Audio();
        audioElRef.current.src = "https://upload.wikimedia.org/wikipedia/commons/2/22/Gymnopedie_No._1_%28ISRC_USUAN1100787%29.mp3";
        audioElRef.current.loop = true;
        audioElRef.current.volume = CONFIG.volumeMusica;

        return () => {
            if (audioElRef.current) audioElRef.current.pause();
            if (proceduralIntervalRef.current) clearInterval(proceduralIntervalRef.current);
        };
    }, []);

    const vibrate = (duration) => {
        if ('vibrate' in navigator) {
            try { navigator.vibrate(duration); } catch {}
        }
    };

    const handleNextAct = () => {
        vibrate(60);
        setAct(prev => prev + 1);
    };

    // Mapeamento de progresso para os 7 Atos atuais
    const progressMap = {
        1: 15, 2: 30, 3: 50, 4: 70, 5: 85, 6: 95, 7: 100
    };
    const progressPercentage = progressMap[act] || 0;

    const startProceduralPiano = () => {
        try {
            window.AudioContext = window.AudioContext || window.webkitAudioContext;
            const ctx = new AudioContext();
            audioCtxRef.current = ctx;

            const masterGain = ctx.createGain();
            masterGain.gain.setValueAtTime(isMuted ? 0 : CONFIG.volumeMusica * 0.35, ctx.currentTime);
            masterGainRef.current = masterGain;

            const delayNode = ctx.createDelay(2.0);
            delayNode.delayTime.value = 0.6;
            delayNodeRef.current = delayNode;

            const feedbackNode = ctx.createGain();
            feedbackNode.gain.value = 0.45;

            delayNode.connect(feedbackNode);
            feedbackNode.connect(delayNode);

            masterGain.connect(ctx.destination);
            delayNode.connect(masterGain);

            const notes = {
                D3: 146.83, Fs3: 185.00, A3: 220.00, Cs4: 277.18, 
                D4: 293.66, Fs4: 369.99, A4: 440.00, Cs5: 554.37, E5: 659.25
            };
            
            const chordProgressions = [
                [notes.D3, notes.A3, notes.Cs4, notes.Fs4, notes.A4],
                [notes.Fs3, notes.Cs4, notes.Fs4, notes.A4, notes.Cs5],
                [notes.D3, notes.A3, notes.Cs4, notes.E5, notes.Fs4],
                [notes.A3, notes.Cs4, notes.A4, notes.Cs5, notes.E5]
            ];
            
            let chordIndex = 0;

            const playProceduralNote = (freq, timeDelay) => {
                if (isMuted) return;

                const osc = ctx.createOscillator();
                const noteGain = ctx.createGain();
                
                osc.type = Math.random() > 0.4 ? 'triangle' : 'sine';
                osc.frequency.setValueAtTime(freq, ctx.currentTime + timeDelay);

                const filter = ctx.createBiquadFilter();
                filter.type = 'lowpass';
                filter.frequency.setValueAtTime(900, ctx.currentTime + timeDelay);

                const now = ctx.currentTime + timeDelay;
                noteGain.gain.setValueAtTime(0, now);
                noteGain.gain.linearRampToValueAtTime(0.35, now + 0.2);
                noteGain.gain.exponentialRampToValueAtTime(0.0001, now + 4.5);

                osc.connect(filter);
                filter.connect(noteGain);
                noteGain.connect(masterGain);
                noteGain.connect(delayNode);

                osc.start(now);
                osc.stop(now + 5.0);
            };

            const playNextChord = () => {
                const chord = chordProgressions[chordIndex];
                chord.forEach((freq, idx) => {
                    const delay = idx * 0.35 + (Math.random() * 0.15);
                    playProceduralNote(freq, delay);
                });
                chordIndex = (chordIndex + 1) % chordProgressions.length;
            };

            playNextChord();
            proceduralIntervalRef.current = setInterval(playNextChord, 5500);

        } catch (e) {
            console.error("Falha ao inicializar Web Audio API:", e);
        }
    };

    const startAudio = () => {
        if (audioStarted) return;
        setAudioStarted(true);

        const playPromise = audioElRef.current.play();
        if (playPromise !== undefined) {
            playPromise.then(() => {
                console.log("Trilha sonora MP3 carregada.");
            }).catch(() => {
                console.log("MP3 bloqueado. Iniciando piano sintetizado procedural...");
                startProceduralPiano();
            });
        }
    };

    const toggleMute = () => {
        const nextMute = !isMuted;
        setIsMuted(nextMute);
        vibrate(40);

        if (audioElRef.current) audioElRef.current.muted = nextMute;

        if (masterGainRef.current && audioCtxRef.current) {
            const vol = act === 6 ? CONFIG.volumeCartaAumentado : CONFIG.volumeMusica;
            masterGainRef.current.gain.linearRampToValueAtTime(
                nextMute ? 0 : vol * 0.35, 
                audioCtxRef.current.currentTime + 0.5
            );
        }
    };

    const adjustVolume = (targetVolume, durationMs) => {
        if (isMuted) return;

        if (audioElRef.current && !audioElRef.current.paused) {
            const step = (targetVolume - audioElRef.current.volume) / (durationMs / 100);
            let currentVol = audioElRef.current.volume;
            
            const interval = setInterval(() => {
                currentVol += step;
                if ((step > 0 && currentVol >= targetVolume) || (step < 0 && currentVol <= targetVolume)) {
                    audioElRef.current.volume = targetVolume;
                    clearInterval(interval);
                } else {
                    audioElRef.current.volume = Math.max(0, Math.min(1, currentVol));
                }
            }, 100);
        }

        if (masterGainRef.current && audioCtxRef.current) {
            masterGainRef.current.gain.linearRampToValueAtTime(
                targetVolume * 0.35, 
                audioCtxRef.current.currentTime + (durationMs / 1000)
            );
        }
    };

    const handleLetterOpen = () => {
        vibrate([50, 100]);
        adjustVolume(CONFIG.volumeCartaAumentado, 2000);
    };

    const handleExperienceEnd = () => {
        adjustVolume(0, 8000);
        setTimeout(() => {
            if (audioElRef.current) audioElRef.current.pause();
            if (proceduralIntervalRef.current) clearInterval(proceduralIntervalRef.current);
        }, 8500);
    };

    return (
        <div className="experience-app">
            {/* Barra de progresso sutil no topo */}
            <div 
                className="progress-bar" 
                style={{ width: `${progressPercentage}%` }}
            />

            {/* Moldura Dourada Global decorativa (envolve todas as telas) */}
            <div className={`screen-frame act-${act}`}>
                <div className="frame-top-heart">
                    <span className="frame-arabesque">❧</span>
                    <span className="frame-heart-icon">♥</span>
                    <span className="frame-arabesque">☙</span>
                </div>
                <div className="frame-bottom-heart">♥</div>
            </div>

            {/* Controle de som flutuante (não aparece no Ato 1) */}
            <button 
                id="musicToggle" 
                className={`music-toggle ${act === 1 ? 'hidden' : ''}`}
                onClick={toggleMute}
                aria-label="Mutar música"
            >
                {isMuted ? (
                    <svg viewBox="0 0 24 24" width="24" height="24">
                        <path fill="currentColor" d="M4.27 3L3 4.27l9 9v.28c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4v-1.73l6 6L21 20.73 4.27 3zM14 7h4V3h-6v4.61l2 2V7z"/>
                    </svg>
                ) : (
                    <svg viewBox="0 0 24 24" width="24" height="24">
                        <path fill="currentColor" d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6zm-2 16c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2z"/>
                    </svg>
                )}
            </button>

            {/* Fundo vivo multicamadas */}
            <BackgroundEffects act={act} />

            {/* Gerenciador de Atos Cinematográficos */}
            <main id="experienceContainer">
                <AnimatePresence mode="wait">
                    {act === 1 && (
                        <Act1 
                            key="act-1" 
                            onNext={() => {
                                startAudio();
                                handleNextAct();
                            }} 
                        />
                    )}
                    {act === 2 && (
                        <Act2 
                            key="act-2" 
                            nomeDela={nomeDela} 
                            onNext={handleNextAct} 
                        />
                    )}
                    {act === 3 && (
                        <Act3 
                            key="act-3" 
                            onNext={handleNextAct} 
                        />
                    )}
                    {act === 4 && (
                        <Act5 
                            key="act-4" 
                            onNext={handleNextAct} 
                        />
                    )}
                    {act === 5 && (
                        <Act6 
                            key="act-5" 
                            onNext={handleNextAct} 
                        />
                    )}
                    {act === 6 && (
                        <Act7 
                            key="act-6" 
                            assinatura={assinatura} 
                            onOpenStart={handleLetterOpen}
                            onNext={handleNextAct} 
                        />
                    )}
                    {act === 7 && (
                        <ActFinal 
                            key="act-7" 
                            onEnd={handleExperienceEnd} 
                        />
                    )}
                </AnimatePresence>
            </main>
        </div>
    );
}

export default App;
