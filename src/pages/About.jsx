import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Globe, Users, TrendingUp, ShieldCheck, Target } from 'lucide-react';
import FadeInUp from '../components/common/FadeInUp';
import { aboutStats, aboutTimeline } from '../constants/data';

gsap.registerPlugin(ScrollTrigger);

const iconMap = { Globe, Users, TrendingUp, ShieldCheck, Target };

const About = () => {
    const titleRef = useRef(null);

    useEffect(() => {
        window.scrollTo(0, 0);

        gsap.fromTo(titleRef.current,
            { opacity: 0, y: 50 },
            { opacity: 1, y: 0, duration: 1.2, ease: 'power4.out' }
        );

        gsap.fromTo('.stats-item',
            { opacity: 0, y: 30 },
            {
                opacity: 1,
                y: 0,
                duration: 0.8,
                stagger: 0.2,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: '.stats-grid',
                    start: 'top 80%',
                },
            }
        );
    }, []);

    return (
        <div className="bg-white pt-20">

            {/* Hero */}
            <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img
                        src="./images/visual06.png"
                        alt="InBody Headquarters"
                        className="w-full h-full object-cover opacity-80"
                        crossOrigin="anonymous"
                    />
                    <div className="absolute inset-0 bg-black/40" />
                </div>
                <div className="relative z-10 text-center px-6">
                    <h1 ref={titleRef} className="text-5xl md:text-7xl font-serif text-white mb-6">
                        Innovating <span className="italic">Wellness</span>
                    </h1>
                    <p className="text-xl text-white/80 max-w-2xl mx-auto font-light">
                        전 세계인의 건강한 삶을 위해 체성분 분석의 표준을 제시합니다.
                    </p>
                </div>
            </section>

            {/* Mission */}
            <section className="py-32 px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                        <FadeInUp>
                            <div className="space-y-8">
                                <h2 className="text-4xl md:text-5xl font-serif text-[var(--color-main-heading)]">Our Mission</h2>
                                <p className="text-xl text-[var(--color-sub-text)] leading-relaxed">
                                    인바디는 기술을 통해 사람들의 삶을 더 건강하게 만드는 것을 목표로 합니다.
                                    우리는 단순한 수치를 넘어, 신체의 변화를 정확하게 이해하고 관리할 수 있는 솔루션을 제공합니다.
                                </p>
                                <div className="grid grid-cols-2 gap-8 pt-8">
                                    {[
                                        { iconName: 'Target', title: '정확성', desc: '글로벌 표준이 되는 정밀한 분석 기술' },
                                        { iconName: 'TrendingUp', title: '혁신', desc: '끊임없는 R&D를 통한 기술 선도' },
                                    ].map((card) => {
                                        const Icon = iconMap[card.iconName];
                                        return (
                                            <div key={card.title} className="space-y-4">
                                                <div className="w-12 h-12 rounded-xl bg-[var(--color-highlight)]/10 flex items-center justify-center text-[var(--color-highlight)]">
                                                    <Icon className="w-6 h-6" />
                                                </div>
                                                <h4 className="font-bold">{card.title}</h4>
                                                <p className="text-sm text-gray-500">{card.desc}</p>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </FadeInUp>
                        <FadeInUp delay={0.2}>
                            <div className="relative rounded-[40px] overflow-hidden shadow-2xl aspect-square lg:aspect-auto lg:h-[600px]">
                                <img
                                    src="./images/company02.png"
                                    alt="InBody Lab"
                                    className="w-full h-full object-cover"
                                    crossOrigin="anonymous"
                                />
                            </div>
                        </FadeInUp>
                    </div>
                </div>
            </section>

            {/* Stats */}
            <section className="py-24 bg-[var(--color-secondary-bg)] px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="stats-grid grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
                        {aboutStats.map((stat) => {
                            const Icon = iconMap[stat.iconName];
                            return (
                                <div key={stat.label} className="stats-item space-y-4">
                                    <div className="w-12 h-12 rounded-full bg-white shadow-sm flex items-center justify-center mx-auto text-[var(--color-highlight)]">
                                        <Icon className="w-6 h-6" />
                                    </div>
                                    <div className="text-4xl font-serif font-bold text-[var(--color-main-heading)]">{stat.value}</div>
                                    <div className="text-sm text-[var(--color-sub-text)] uppercase tracking-wider">{stat.label}</div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Timeline */}
            <section className="py-32 px-6 overflow-hidden">
                <div className="max-w-7xl mx-auto">
                    <FadeInUp>
                        <div className="text-center mb-24">
                            <h2 className="text-4xl md:text-5xl font-serif mb-6">Our Journey</h2>
                            <p className="text-gray-500">체성분 분석의 역사를 새로 써온 인바디의 발자취입니다.</p>
                        </div>
                    </FadeInUp>
                    <div className="relative">
                        <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-gray-200 hidden md:block" />
                        <div className="space-y-24">
                            {aboutTimeline.map((item, i) => (
                                <div key={item.year} className={`flex flex-col md:flex-row items-center gap-8 md:gap-0 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                                    <div className="flex-1 text-center md:text-left px-8">
                                        <FadeInUp>
                                            <div className={`space-y-4 ${i % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                                                <div className="text-3xl font-serif font-bold text-[var(--color-highlight)]">{item.year}</div>
                                                <h3 className="text-xl font-bold">{item.title}</h3>
                                                <p className={`text-gray-500 max-w-md mx-auto ${i % 2 === 0 ? 'md:ml-auto md:mr-0' : 'md:ml-0 md:mr-auto'}`}>
                                                    {item.desc}
                                                </p>
                                            </div>
                                        </FadeInUp>
                                    </div>
                                    <div className="relative z-10 w-4 h-4 rounded-full bg-[var(--color-highlight)] border-4 border-white shadow-md" />
                                    <div className="flex-1" />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Global Presence */}
            <section className="py-32 bg-black text-white px-6">
                <div className="max-w-7xl mx-auto text-center">
                    <FadeInUp>
                        <h2 className="text-4xl md:text-6xl font-serif mb-12">Global Presence</h2>
                        <p className="text-white/60 max-w-3xl mx-auto mb-20 text-lg whitespace-pre-line">
                            {'서울 본사를 중심으로 전 세계 110여 개국에서 인바디의 기술력을 만나볼 수 있습니다.\n우리는 국경을 넘어 모든 이의 건강한 삶을 지원합니다.'}
                        </p>
                    </FadeInUp>
                    <FadeInUp delay={0.2}>
                        <div className="relative rounded-[40px] overflow-hidden aspect-[21/9]">
                            <img
                                src="./images/global01.png"
                                alt="Global Map"
                                className="w-full h-full object-cover opacity-50"
                                crossOrigin="anonymous"
                            />
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-20">
                                    {['Seoul', 'Los Angeles', 'Tokyo', 'Berlin'].map((city) => (
                                        <div key={city} className="text-center group cursor-default">
                                            <div className="text-2xl font-serif mb-2 group-hover:text-[var(--color-highlight)] transition-colors">{city}</div>
                                            <div className="text-[10px] uppercase tracking-widest text-white/40">Regional Hub</div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </FadeInUp>
                </div>
            </section>

        </div>
    );
};

export default About;
