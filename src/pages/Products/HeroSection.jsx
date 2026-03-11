import { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { gsap } from 'gsap';
import FadeInUp from '../../components/common/FadeInUp';

const HeroSection = () => {
    const heroTitleRef = useRef(null);
    const heroSubtitleRef = useRef(null);
    const heroButtonsRef = useRef(null);
    const { scrollY } = useScroll();
    const heroY = useTransform(scrollY, [0, 1000], [0, 300]);

    useEffect(() => {
        const tl = gsap.timeline();
        tl.fromTo(heroTitleRef.current,
            { opacity: 0, y: 60 },
            { opacity: 1, y: 0, duration: 1.2, ease: 'power4.out' }
        )
            .fromTo(heroSubtitleRef.current,
                { opacity: 0, y: 30 },
                { opacity: 1, y: 0, duration: 1, ease: 'power3.out' },
                '-=0.8'
            )
            .fromTo(heroButtonsRef.current,
                { opacity: 0, scale: 0.9 },
                { opacity: 1, scale: 1, duration: 0.8, ease: 'back.out(1.7)' },
                '-=0.6'
            );
    }, []);

    return (
        <section className="relative h-[1000px] flex items-center justify-center overflow-hidden pt-20">
            {/* Parallax Background */}
            <motion.div className="absolute inset-0 z-0" style={{ y: heroY }}>
                <div className="absolute inset-0 bg-black/30 z-10" />
                <img
                    src="./images/visual.png"
                    alt="InBody Lifestyle"
                    className="w-full h-full object-cover"
                    crossOrigin="anonymous"
                    onError={(e) => {
                        if (!e.target.src.includes('picsum')) {
                            e.target.src = 'https://picsum.photos/seed/inbody-home/1920/1080';
                        }
                    }}
                />
            </motion.div>

            {/* Content */}
            <div className="relative z-10 text-center px-4 sm:px-6 w-full max-w-7xl mx-auto">
                <FadeInUp>
                    <h1
                        ref={heroTitleRef}
                        className="text-4xl sm:text-5xl md:text-7xl lg:text-[96px] font-serif tracking-tighter text-white mb-6 leading-[1.1] whitespace-nowrap"
                    >
                        HEALING BEGINS<br />
                        <span className="italic font-light text-[var(--color-primary-bg)]">WITH THE MOVEMENT</span>
                    </h1>
                </FadeInUp>
                <FadeInUp delay={0.2}>
                    <p ref={heroSubtitleRef} className="text-lg md:text-2xl text-white/90 font-light max-w-2xl mx-auto">
                        A MOMENT TO REMEMBER
                    </p>
                </FadeInUp>
                <FadeInUp delay={0.4}>
                    <div ref={heroButtonsRef} className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
                        <button className="bg-[var(--color-cta-bg)] text-[var(--color-cta-text)] px-8 py-4 rounded-full text-lg font-medium hover:bg-[#8A6541] transition-colors w-full sm:w-auto">
                            Download App
                        </button>
                        <button className="bg-white/10 backdrop-blur-md border border-white/30 text-white px-8 py-4 rounded-full text-lg font-medium hover:bg-white/20 transition-colors w-full sm:w-auto">
                            InBody Report
                        </button>
                    </div>
                </FadeInUp>
            </div>
        </section>
    );
};

export default HeroSection;
