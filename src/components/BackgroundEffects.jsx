import React, { useEffect, useRef } from 'react';

const BackgroundEffects = ({ act }) => {
    const canvasRef = useRef(null);
    const petalsRef = useRef([]);
    const sparklesRef = useRef([]);

    // Cores de pétalas e brilhos
    const petalColors = [
        'rgba(248, 187, 217, 0.35)',
        'rgba(232, 160, 191, 0.35)',
        'rgba(212, 106, 146, 0.3)'
    ];

    const goldSparkleColors = [
        'rgba(212, 175, 55, 0.6)',
        'rgba(255, 255, 255, 0.75)',
        'rgba(248, 187, 217, 0.5)'
    ];

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');

        const resizeCanvas = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };

        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        const isFinalAct = act === 8;
        
        // Mantemos os efeitos ativados no Ato 1 para bater com a imagem de referência (pétalas e faíscas)
        // Mas com o Canvas empilhado atrás dos textos no HTML para não atrapalhar
        const maxPetals = isFinalAct ? 35 : 15;
        const maxSparkles = isFinalAct ? 35 : 20;

        // Classe de Pétalas
        class Petal {
            constructor() {
                this.reset();
                this.y = Math.random() * canvas.height - canvas.height;
            }

            reset() {
                this.x = Math.random() * canvas.width;
                this.y = -20;
                this.size = Math.random() * 8 + 5;
                this.speedY = Math.random() * 0.6 + 0.3;
                this.speedX = Math.random() * 0.8 - 0.4;
                this.rotation = Math.random() * 360;
                this.rotationSpeed = Math.random() * 1.2 - 0.6;
                this.color = petalColors[Math.floor(Math.random() * petalColors.length)];
                this.opacity = Math.random() * 0.16 + 0.12;
                this.oscillationSpeed = Math.random() * 0.015 + 0.005;
                this.oscillationTime = Math.random() * 100;
            }

            update() {
                this.y += this.speedY;
                this.oscillationTime += this.oscillationSpeed;
                this.x += this.speedX + Math.sin(this.oscillationTime) * 0.25;
                this.rotation += this.rotationSpeed;

                if (this.y > canvas.height + 20 || this.x < -20 || this.x > canvas.width + 20) {
                    this.reset();
                }
            }

            draw() {
                ctx.save();
                ctx.translate(this.x, this.y);
                ctx.rotate((this.rotation * Math.PI) / 180);
                ctx.globalAlpha = this.opacity;
                ctx.fillStyle = this.color;
                ctx.beginPath();
                ctx.ellipse(0, 0, this.size, this.size * 0.65, 0, 0, Math.PI * 2);
                ctx.fill();

                ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
                ctx.lineWidth = 0.4;
                ctx.beginPath();
                ctx.moveTo(-this.size, 0);
                ctx.lineTo(this.size, 0);
                ctx.stroke();
                ctx.restore();
            }
        }

        // Classe de Brilhos
        class Sparkle {
            constructor() {
                this.reset();
                this.y = Math.random() * canvas.height;
            }

            reset() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.size = Math.random() * 1.6 + 0.6;
                this.color = goldSparkleColors[Math.floor(Math.random() * goldSparkleColors.length)];
                this.opacity = Math.random() * 0.18 + 0.08;
                this.opacitySpeed = Math.random() * 0.012 + 0.004;
                this.blinkDirection = Math.random() > 0.5 ? 1 : -1;
            }

            update() {
                this.y -= 0.12;
                this.opacity += this.opacitySpeed * this.blinkDirection;

                if (this.opacity >= 0.7) {
                    this.blinkDirection = -1;
                } else if (this.opacity <= 0.05) {
                    this.blinkDirection = 1;
                    this.x = Math.random() * canvas.width;
                    this.y = canvas.height + 10;
                }

                if (this.y < -10) {
                    this.y = canvas.height + 10;
                }
            }

            draw() {
                ctx.save();
                ctx.globalAlpha = this.opacity;
                ctx.fillStyle = this.color;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();

                if (this.opacity > 0.5) {
                    ctx.shadowColor = this.color;
                    ctx.shadowBlur = this.size * 2;
                    ctx.fillRect(this.x - 0.5, this.y - this.size * 1.2, 1, this.size * 2.4);
                    ctx.fillRect(this.x - this.size * 1.2, this.y - 0.5, this.size * 2.4, 1);
                }
                ctx.restore();
            }
        }

        petalsRef.current = Array.from({ length: maxPetals }, () => new Petal());
        sparklesRef.current = Array.from({ length: maxSparkles }, () => new Sparkle());

        let animationFrameId;
        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            sparklesRef.current.forEach(sparkle => {
                sparkle.update();
                sparkle.draw();
            });

            petalsRef.current.forEach(petal => {
                petal.update();
                petal.draw();
            });

            animationFrameId = requestAnimationFrame(animate);
        };

        animate();

        return () => {
            window.removeEventListener('resize', resizeCanvas);
            cancelAnimationFrame(animationFrameId);
        };
    }, [act]);

    return (
        <div className="background-effects-wrapper">
            <div className={`dynamic-gradient act-${act}`} />
            <div className="mist-container">
                <div className="mist-cloud mist-1" />
                <div className="mist-cloud mist-2" />
            </div>
            <canvas ref={canvasRef} id="effectsCanvas" />
        </div>
    );
};

export default BackgroundEffects;
