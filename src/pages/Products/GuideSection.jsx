import { Play, ArrowRight } from 'lucide-react';
import FadeInUp from '../../components/common/FadeInUp';
import { guideItems } from '../../constants/data';

const GuideSection = () => (
    <section id="find_your_guide" className="py-[100px] px-[5%] bg-[var(--color-primary-bg)] relative">
        {/* Subtle noise texture */}
        <div
            className="absolute inset-0 opacity-[0.03] pointer-events-none"
            style={{
                backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")',
            }}
        />

        <div className="max-w-[1440px] mx-auto relative z-10">
            <FadeInUp>
                <h2 className="text-[48px] font-serif text-[var(--color-main-heading)] tracking-[-0.02em] mb-12">Find Your Guide</h2>
            </FadeInUp>

            <div className="flex overflow-x-auto md:grid md:grid-cols-4 gap-6 pb-8 md:pb-0 snap-x snap-mandatory hide-scrollbar">
                {guideItems.map((guide, i) => (
                    <FadeInUp key={guide.name} delay={i * 0.1}>
                        <div className="group cursor-pointer min-w-[280px] md:min-w-0 snap-start">
                            <div className="relative overflow-hidden rounded-xl aspect-[4/3] mb-6 shadow-sm bg-gray-100">
                                <img
                                    src={guide.img}
                                    alt={guide.name}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                    crossOrigin="anonymous"
                                />
                                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors duration-500 flex items-center justify-center">
                                    <div className="w-12 h-12 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center text-[var(--color-main-heading)] opacity-80 group-hover:opacity-100 transition-opacity duration-300">
                                        <Play className="w-5 h-5 ml-1" fill="currentColor" />
                                    </div>
                                </div>
                            </div>
                            <div className="text-[10px] uppercase tracking-[0.1em] text-[var(--color-highlight)] font-medium mb-2">{guide.role}</div>
                            <h3 className="text-[20px] font-sans text-[var(--color-main-heading)] mb-3">{guide.name}</h3>
                            <p className="text-[14px] text-[var(--color-sub-text)] leading-[1.6] mb-4">{guide.desc}</p>
                            <div className="flex items-center text-sm text-[var(--color-main-heading)]">
                                <span className="border-b border-transparent group-hover:border-[var(--color-main-heading)]/50 pb-0.5">View More</span>
                                <ArrowRight className="w-4 h-4 ml-2 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                            </div>
                        </div>
                    </FadeInUp>
                ))}
            </div>
        </div>
    </section>
);

export default GuideSection;
