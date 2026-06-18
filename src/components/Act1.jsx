import React from 'react';
import { motion } from 'framer-motion';
import CinematicButton from './CinematicButton';

const Act1 = ({ onNext }) => {
    // Animação elástica 3D tipo livro abrindo (mais ágil)
    const itemVariants = {
        hidden: { 
            opacity: 0, 
            y: 20,
            scale: 0.96,
            rotateX: 10,
            filter: 'blur(6px)'
        },
        visible: (customDelay) => ({
            opacity: 1,
            y: 0,
            scale: 1,
            rotateX: 0,
            filter: 'blur(0px)',
            transition: {
                delay: customDelay,
                duration: 1.0,
                ease: [0.34, 1.56, 0.64, 1]
            }
        })
    };

    const dividerVariants = {
        hidden: { opacity: 0, scaleX: 0 },
        visible: (customDelay) => ({
            opacity: 1,
            scaleX: 1,
            transition: {
                delay: customDelay + 0.3,
                duration: 1.0,
                ease: 'easeOut'
            }
        })
    };

    const Divisor = ({ delay }) => (
        <motion.div 
            className="act1-divisor"
            custom={delay}
            initial="hidden"
            animate="visible"
            variants={dividerVariants}
        >
            <span className="divisor-line"></span>
            <span className="divisor-heart">♡</span>
            <span className="divisor-line"></span>
        </motion.div>
    );

    return (
        <motion.div 
            className="act-content act-1-wrapper"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.8 } }}
        >
            <div className="content-wrapper">
                <div className="story-text-container-accumulative">
                    {/* Frase 1 */}
                    <motion.p 
                        className="story-text act1-title-ref"
                        custom={0.5}
                        initial="hidden"
                        animate="visible"
                        variants={itemVariants}
                    >
                        Se eu pudesse te dar qualquer presente hoje
                    </motion.p>

                    {/* Divisor 1 */}
                    <Divisor delay={0.5} />

                    {/* Frase 2 */}
                    <motion.p 
                        className="story-text act1-text-ref"
                        custom={2.2}
                        initial="hidden"
                        animate="visible"
                        variants={itemVariants}
                    >
                        Eu te daria a capacidade de se enxergar pelos meus olhos
                    </motion.p>

                    {/* Divisor 2 */}
                    <Divisor delay={2.2} />

                    {/* Frase 3 */}
                    <motion.p 
                        className="story-text act1-title-ref-gold"
                        custom={3.8}
                        initial="hidden"
                        animate="visible"
                        variants={itemVariants}
                    >
                        Porque talvez você finalmente entendesse o quanto é especial para <span className="handwritten-inline">mim~♡</span>
                    </motion.p>
                </div>

                {/* Botão de Continuar - Atraso reduzido para dinamismo */}
                <CinematicButton label="Continuar" onClick={onNext} delay={5.2} />
            </div>
        </motion.div>
    );
};

export default Act1;
