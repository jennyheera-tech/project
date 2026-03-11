import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Zap, Shield, Cpu, BarChart3, Microscope, Globe2 } from 'lucide-react';
import { techCards } from '../constants/data';

gsap.registerPlugin(ScrollTrigger);

const iconMap = { Zap, Shield, Cpu, BarChart3, Microscope, Globe2 };

const Technology = () => {
    const containerRef = useRef(null);

    useEffect(() => {
        window.scrollTo(0, 0);
        const ctx = gsap.context(() => {
            gsap.from('.tech-hero-content > *', {
                y: 40, opacity: 0, duration: 1, stagger: 0.2, ease: 'power3.out',
            });
            gsap.fromTo('.tech-card',
                { y: 60, opacity: 0 },
                {
                    y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: 'power2.out',
                    scrollTrigger: { trigger: '.tech-grid', start: 'top 90%', toggleActions: 'play none none none' },
                }
            );
            gsap.from('.diagram-element', {
                scale: 0.8, opacity: 0, duration: 1.5, ease: 'expo.out',
                scrollTrigger: { trigger: '.diagram-section', start: 'top 70%' },
            });
        }, containerRef);

        const timer = setTimeout(() => ScrollTrigger.refresh(), 500);
        return () => { ctx.revert(); clearTimeout(timer); };
    }, []);

    return (
        <div ref={containerRef} className="pt-20 bg-white min-h-screen font-sans">

            {/* Hero */}
            <section className="relative py-32 px-6 bg-[var(--color-dark-accent)] text-white overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[var(--color-highlight)] via-transparent to-transparent" />
                    <div className="h-full w-full bg-[url('./images/visual07.png')]" />
                </div>
                <div className="max-w-7xl mx-auto relative z-10 tech-hero-content">
                    <div className="inline-block px-4 py-1 rounded-full border border-[var(--color-highlight)] text-[var(--color-highlight)] text-[10px] uppercase tracking-widest font-bold mb-8">
                        R&D Excellence
                    </div>
                    <h1 className="text-5xl md:text-7xl font-serif mb-8 leading-[1.1]">
                        The Science of <br />
                        <span className="italic text-[var(--color-highlight)]">Human Measurement</span>
                    </h1>
                    <p className="text-lg md:text-xl text-white/60 max-w-2xl leading-relaxed font-light">
                        인바디 기술은 수십 년간의 임상 연구와 공학적 혁신의 결과물입니다.
                        우리는 특허받은 DSM-BIA 기술을 통해 가장 정확한 체성분 데이터를 제공합니다.
                    </p>
                </div>
            </section>

            {/* Core Technology Grid */}
            <section className="py-32 px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="mb-20">
                        <h2 className="text-3xl md:text-5xl font-serif mb-6 text-[var(--color-main-heading)]">Core Technologies</h2>
                        <div className="w-20 h-1 bg-[var(--color-highlight)]" />
                    </div>
                    <div className="tech-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {techCards.map((tech) => {
                            const Icon = iconMap[tech.iconName];
                            return (
                                <div key={tech.title} className="tech-card p-10 rounded-2xl border border-black/5 bg-[var(--color-primary-bg)] hover:shadow-xl transition-all duration-500 group opacity-0">
                                    <div className="text-[var(--color-highlight)] mb-8 group-hover:scale-110 transition-transform duration-300 origin-left">
                                        <Icon className="w-8 h-8" />
                                    </div>
                                    <h3 className="text-xl font-bold mb-4 text-[var(--color-main-heading)]">{tech.title}</h3>
                                    <p className="text-sm text-[var(--color-sub-text)] leading-relaxed">{tech.desc}</p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* How It Works Diagram */}
            <section className="diagram-section py-32 px-6 bg-[var(--color-primary-bg)] overflow-hidden">
                <div className="max-w-7xl mx-auto">
                    <div className="flex flex-col lg:flex-row items-center gap-20">
                        <div className="lg:w-1/2 space-y-8">
                            <h2 className="text-4xl md:text-6xl font-serif leading-tight">
                                HOW <span className="italic">IT WORKS</span>
                            </h2>
                            <p className="text-lg text-[var(--color-sub-text)] leading-relaxed">
                                인바디는 인체에 무해한 미세 전류를 흘려보내 발생하는 저항(임피던스)을 측정합니다.
                                근육은 지방보다 수분 함량이 높아 전류가 더 잘 흐르는 원리를 이용합니다.
                                인바디의 기술은 이러한 신호들을 분석하여 당신의 몸을 정밀한 데이터로 변환합니다.
                            </p>
                            <ul className="space-y-4">
                                {['부위별 분석', '체수분 균형 모니터링', '내장지방 평가'].map((item) => (
                                    <li key={item} className="flex items-center gap-3 text-sm font-medium text-[var(--color-main-heading)]">
                                        <div className="w-1.5 h-1.5 rounded-full bg-[var(--color-highlight)]" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="lg:w-1/2 relative">
                            <div className="diagram-element relative aspect-square max-w-md mx-auto">
                                <div className="absolute inset-0 border-2 border-dashed border-[var(--color-highlight)]/30 rounded-full animate-[spin_20s_linear_infinite]" />
                                <div className="absolute inset-10 border border-[var(--color-highlight)]/20 rounded-full animate-[spin_15s_linear_infinite_reverse]" />
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="w-48 h-48 bg-white rounded-3xl shadow-2xl flex items-center justify-center p-8">
                                        <img
                                            src="./images/tech02.png"
                                            alt="Technology Core"
                                            className="w-full h-full object-contain opacity-80"
                                            referrerPolicy="no-referrer"
                                        />
                                    </div>
                                </div>
                                {[
                                    { top: '10%', left: '20%', label: '50kHz' },
                                    { top: '80%', left: '15%', label: '250kHz' },
                                    { top: '40%', right: '5%', label: '500kHz' },
                                ].map((point, i) => (
                                    <div key={i} className="absolute bg-white px-3 py-1 rounded-full shadow-md text-[10px] font-bold tracking-tighter text-[var(--color-highlight)]" style={point}>
                                        {point.label}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

        </div>
    );
};

export default Technology;
