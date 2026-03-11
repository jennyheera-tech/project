import { useEffect } from 'react';
import { Activity, Wind, Database } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import FadeInUp from '../../components/common/FadeInUp';

gsap.registerPlugin(ScrollTrigger);

const iconMap = { Activity, Wind, Database };

const BENEFIT_CARDS = [
    { iconName: 'Activity', title: '정확하고 신속한 측정', desc: '특허 받은 엄지 전극 기술로 상체까지 포함한 정밀한 체성분 분석이 가능합니다.' },
    { iconName: 'Wind', title: '전문가용 알고리즘 그대로', desc: '병원·헬스장에서 사용하는 전문가용 인바디 알고리즘을 그대로 적용했습니다.' },
    { iconName: 'Database', title: '한눈에 보는 신체 데이터', desc: '근육량, 체지방량, 체지방률, 내장지방레벨까지 쉽게 확인할 수 있습니다.' },
];

const BenefitsSection = () => {
    useEffect(() => {
        gsap.to('.benefit-card', {
            opacity: 1,
            y: 0,
            duration: 1,
            stagger: 0.2,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: '.benefits-grid',
                start: 'top 80%',
                toggleActions: 'play none none none',
            },
        });
    }, []);

    return (
        <section id="benefits" className="py-32 px-6 bg-[var(--color-secondary-bg)] overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <FadeInUp>
                    <div className="text-center mb-20">
                        <h2 className="text-4xl md:text-5xl font-serif mb-6">Core Benefits</h2>
                        <div className="w-12 h-[1px] bg-[var(--color-highlight)] mx-auto" />
                    </div>
                </FadeInUp>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 benefits-grid">
                    {BENEFIT_CARDS.map((item) => {
                        const Icon = iconMap[item.iconName];
                        return (
                            <div
                                key={item.title}
                                className="benefit-card p-10 rounded-2xl border border-[var(--color-main-heading)]/10 bg-[var(--color-secondary-bg)] hover:shadow-xl transition-all duration-300 group opacity-0 translate-y-10"
                            >
                                <div className="text-[var(--color-highlight)] mb-6 group-hover:scale-110 transition-transform duration-300 origin-left">
                                    <Icon className="w-8 h-8" />
                                </div>
                                <h3 className="text-xl font-serif font-medium mb-4">{item.title}</h3>
                                <p className="text-[var(--color-sub-text)] leading-relaxed">{item.desc}</p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default BenefitsSection;
