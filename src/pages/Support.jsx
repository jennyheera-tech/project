import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
    MessageSquare, Phone, Mail, FileText,
    HelpCircle, UserCheck, ArrowRight, Search, Plus,
} from 'lucide-react';
import { supportChannels, faqItems } from '../constants/data';

gsap.registerPlugin(ScrollTrigger);

const iconMap = { MessageSquare, Phone, Mail, FileText };

const Support = () => {
    const heroRef = useRef(null);
    const scrollRef = useRef(null);

    useEffect(() => {
        window.scrollTo(0, 0);

        const ctx = gsap.context(() => {
            // Hero Animation
            gsap.from('.support-hero-content > *', {
                y: 30,
                opacity: 0,
                duration: 0.8,
                stagger: 0.15,
                ease: 'power2.out',
            });

            // Support Cards Animation - 실행 시점을 90%로 조정하여 더 빨리 나타나게 함
            gsap.to('.support-card', {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 0.8,
                stagger: 0.1,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: '.support-grid',
                    start: 'top 90%', // 섹션 상단이 화면 90% 지점에 도달하면 실행
                    toggleActions: 'play none none none'
                },
            });
        });

        return () => ctx.revert();
    }, []);

    return (
        <div className="pt-20 bg-[var(--color-primary-bg)] min-h-screen font-sans overflow-x-hidden">

            {/* Hero Search */}
            <section ref={heroRef} className="py-16 md:py-20 px-6">
                <div className="max-w-4xl mx-auto text-center support-hero-content">
                    <h1 className="text-5xl md:text-7xl font-serif mb-6 text-[var(--color-main-heading)]">
                        How can we <br />
                        <span className="italic text-[var(--color-highlight)]">help you?</span>
                    </h1>
                    <p className="text-lg text-[var(--color-sub-text)] mb-8 max-w-2xl mx-auto font-light">
                        제품구입 및 AS관련 궁금한 점을 문의해 주세요.
                    </p>
                    <div className="relative max-w-xl mx-auto">
                        <input
                            type="text"
                            placeholder="Search for answers..."
                            className="w-full px-8 py-5 rounded-2xl bg-white shadow-sm border border-black/5 focus:outline-none focus:ring-2 focus:ring-[var(--color-highlight)]/20 transition-all text-sm"
                        />
                        <button className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[var(--color-highlight)] transition-colors">
                            <Search className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            </section>

            {/* Support Channels */}
            <section className="py-12 md:py-16 px-6">
                <div className="max-w-7xl mx-auto">
                    {/* opacity-0과 살짝 아래(translate-y-8)에서 시작하도록 설정 */}
                    <div className="support-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {supportChannels.map((item) => {
                            const Icon = iconMap[item.iconName] || HelpCircle; // 아이콘 없을 시 기본값 설정
                            return (
                                <div
                                    key={item.title}
                                    className="support-card p-8 rounded-3xl bg-white border border-black/5 hover:shadow-xl transition-all duration-300 flex flex-col items-start opacity-0 translate-y-8"
                                >
                                    <div className="w-12 h-12 rounded-2xl bg-[var(--color-primary-bg)] text-[var(--color-highlight)] flex items-center justify-center mb-6">
                                        <Icon className="w-5 h-5" />
                                    </div>
                                    <h3 className="text-lg font-bold mb-3 text-[var(--color-main-heading)]">{item.title}</h3>
                                    <p className="text-sm text-[var(--color-sub-text)] mb-8 leading-relaxed flex-1">{item.desc}</p>
                                    <button className="text-xs font-bold uppercase tracking-widest text-[var(--color-highlight)] flex items-center gap-2 group">
                                        {item.action}
                                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                    </button>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* FAQ */}
            <section className="py-20 md:py-24 px-6 bg-white">
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-12 md:mb-16">
                        <h2 className="text-4xl font-serif mb-4">FAQ</h2>
                        <p className="text-[var(--color-sub-text)]">인바디 제품구매, A/S예약, 인바디 결과지 구매 등 고객님들이 자주 묻는 질문들입니다.</p>
                    </div>
                    <div className="space-y-4">
                        {faqItems.map((faq, index) => (
                            <div key={index} className="border border-black/5 rounded-2xl p-6 hover:bg-[var(--color-primary-bg)]/30 transition-colors cursor-pointer group">
                                <div className="flex items-center justify-between mb-2">
                                    <h4 className="font-bold text-[var(--color-main-heading)] flex items-center gap-3">
                                        <HelpCircle className="w-4 h-4 text-[var(--color-highlight)] shrink-0" />
                                        {faq.q}
                                    </h4>
                                    <Plus className="w-4 h-4 text-gray-300 group-hover:rotate-90 transition-transform shrink-0" />
                                </div>
                                <p className="text-sm text-[var(--color-sub-text)] leading-relaxed pl-7">{faq.a}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Banner */}
            <section className="py-20 md:py-24 px-6">
                <div className="max-w-5xl mx-auto bg-[var(--color-dark-accent)] rounded-[3rem] p-10 md:p-16 text-center text-white relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--color-highlight)]/10 rounded-full blur-3xl" />
                    <div className="relative z-10">
                        <UserCheck className="w-16 h-16 text-[var(--color-highlight)] mx-auto mb-6" />
                        <h2 className="text-4xl md:text-5xl font-serif mb-6">Ready to get started?</h2>
                        <p className="text-white/60 mb-10 max-w-lg mx-auto font-light">
                            InBody 제품을 등록하고 다양한 혜택을 받아보세요.
                        </p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <button className="bg-[var(--color-highlight)] text-white px-10 py-4 rounded-full text-sm font-bold uppercase tracking-widest hover:bg-[#8A6541] transition-all w-full sm:w-auto">
                                Register Product
                            </button>
                            <button className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-10 py-4 rounded-full text-sm font-bold uppercase tracking-widest hover:bg-white/20 transition-all w-full sm:w-auto">
                                Find a Center
                            </button>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Support;