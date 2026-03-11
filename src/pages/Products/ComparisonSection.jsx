import { useEffect } from 'react';
import { Check, X } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import FadeInUp from '../../components/common/FadeInUp';
import { comparisonBadItems, comparisonGoodItems } from '../../constants/data';

gsap.registerPlugin(ScrollTrigger);

const ComparisonSection = () => {
    useEffect(() => {
        gsap.fromTo('.comparison-container',
            { opacity: 0, scale: 0.95 },
            {
                opacity: 1,
                scale: 1,
                duration: 1.2,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: '.comparison-container',
                    start: 'top 85%',
                    toggleActions: 'play none none none',
                },
            }
        );
        gsap.fromTo('.inbody-highlight-bg',
            { scaleX: 0 },
            {
                scaleX: 1,
                duration: 1.5,
                ease: 'expo.out',
                scrollTrigger: {
                    trigger: '.comparison-container',
                    start: 'top 85%',
                },
            }
        );
    }, []);

    return (
        <section id="compare" className="py-32 px-6 bg-[var(--color-secondary-bg)]">
            <div className="max-w-5xl mx-auto">
                <FadeInUp>
                    <div className="text-center mb-20">
                        <h2 className="text-4xl md:text-5xl font-serif mb-6">Why we are different</h2>
                        <div className="w-12 h-[1px] bg-[var(--color-highlight)] mx-auto" />
                    </div>
                </FadeInUp>

                <FadeInUp delay={0.2}>
                    <div className="comparison-container grid grid-cols-1 md:grid-cols-2 gap-0 border border-[var(--color-main-heading)]/10 rounded-3xl overflow-hidden shadow-2xl relative">

                        {/* Left: Average */}
                        <div className="p-10 bg-white relative z-10">
                            <h3 className="text-2xl font-serif mb-8 text-[var(--color-sub-text)]">Average Checkup</h3>
                            <ul className="space-y-6">
                                {comparisonBadItems.map((item) => (
                                    <li key={item} className="flex items-center text-[var(--color-sub-text)]">
                                        <X className="w-5 h-5 mr-4 text-red-400 opacity-50" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Right: InBody */}
                        <div className="p-10 bg-[var(--color-highlight)] text-white relative overflow-hidden group">
                            <div className="inbody-highlight-bg absolute inset-0 bg-gradient-to-br from-[var(--color-highlight)] to-[#8A6541] origin-left z-0" />
                            <div className="absolute top-[-20%] right-[-10%] w-64 h-64 bg-white/10 rounded-full blur-3xl group-hover:scale-110 transition-transform duration-1000" />
                            <div className="absolute bottom-[-10%] left-[-5%] w-48 h-48 bg-black/10 rounded-full blur-2xl group-hover:translate-x-4 transition-transform duration-1000" />
                            <div className="relative z-10">
                                <h3 className="text-3xl font-serif mb-8 flex items-center gap-3">
                                    InBody<div className="h-[2px] w-12 bg-white/50" />
                                </h3>
                                <ul className="space-y-6">
                                    {comparisonGoodItems.map((item) => (
                                        <li key={item} className="flex items-center group/item">
                                            <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center mr-4 group-hover/item:bg-white/40 transition-colors">
                                                <Check className="w-4 h-4 text-white" />
                                            </div>
                                            <span className="flex-1 text-lg font-light leading-snug">{item}</span>
                                        </li>
                                    ))}
                                </ul>
                                <div className="mt-12 pt-8 border-t border-white/20">
                                    <div className="flex items-center gap-4">
                                        <div className="flex -space-x-2">
                                            {[1, 2, 3].map((i) => (
                                                <div key={i} className="w-8 h-8 rounded-full border-2 border-[var(--color-highlight)] overflow-hidden bg-gray-200">
                                                    <img src={`https://picsum.photos/seed/user${i + 10}/100/100`} alt="User" crossOrigin="anonymous" />
                                                </div>
                                            ))}
                                        </div>
                                        <p className="text-xs font-medium text-white/80">12,400+ users trust InBody</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>
                </FadeInUp>
            </div>
        </section>
    );
};

export default ComparisonSection;
