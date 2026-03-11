import { Star, ArrowRight } from 'lucide-react';
import FadeInUp from '../../components/common/FadeInUp';
import { reviews } from '../../constants/data';

const ReviewsSection = () => (
    <section className="bg-[#FAF9F6] py-32 px-6 font-serif border-t border-black/5">
        <div className="max-w-7xl mx-auto">

            {/* Header */}
            <div className="max-w-4xl mx-auto text-center mb-24">
                <FadeInUp>
                    <h2 className="text-5xl md:text-6xl text-gray-800 mb-10 italic leading-tight">
                        Real Stories <span className="text-[#A67C52]">from InBody Users</span>
                    </h2>
                </FadeInUp>
                <FadeInUp delay={0.1}>
                    <div className="flex flex-col md:flex-row items-center justify-center gap-6 text-left max-w-2xl mx-auto">
                        <p className="text-base text-gray-600 leading-relaxed italic flex-1">
                            "인바디와 함께 건강한 변화를 경험한 수많은 사용자들의 생생한 후기를 확인해보세요."
                        </p>
                        <div className="flex items-center gap-4 border-l-0 md:border-l md:pl-6 border-gray-300">
                            <div className="flex -space-x-3">
                                {[1, 2, 3, 4].map((i) => (
                                    <div key={i} className="w-10 h-10 rounded-full border-2 border-[#FAF9F6] overflow-hidden bg-gray-200">
                                        <img src={`https://picsum.photos/seed/user${i}/100/100`} alt="User" crossOrigin="anonymous" />
                                    </div>
                                ))}
                            </div>
                            <div className="text-[11px] font-sans">
                                <p className="font-bold text-gray-900 uppercase tracking-wider">4.9 / 5.0 Rating</p>
                                <p className="text-gray-500">Based on 12,400+ reviews</p>
                            </div>
                        </div>
                    </div>
                </FadeInUp>
            </div>

            {/* Grid */}
            <div className="border-t border-l border-gray-200 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                {reviews.map((review, idx) => (
                    <FadeInUp key={review.name} delay={idx * 0.05}>
                        <div className="p-12 border-r border-b border-gray-200 min-h-[400px] hover:bg-white transition-colors group flex flex-col justify-between">
                            <div>
                                <div className="flex gap-1 mb-6">
                                    {[...Array(5)].map((_, i) => (
                                        <Star
                                            key={i}
                                            className={`w-4 h-4 ${i < review.rating ? 'text-[#A67C52] fill-[#A67C52]' : 'text-gray-200'}`}
                                        />
                                    ))}
                                </div>
                                <p className="text-xl text-gray-700 leading-relaxed italic mb-8">"{review.content}"</p>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-100">
                                    <img src={review.avatar} alt={review.name} crossOrigin="anonymous" />
                                </div>
                                <div>
                                    <h4 className="text-lg font-sans font-bold text-gray-900">{review.name}</h4>
                                    <p className="text-xs text-[#A67C52] font-sans uppercase tracking-widest">{review.product}</p>
                                </div>
                            </div>
                        </div>
                    </FadeInUp>
                ))}

                {/* CTA Card */}
                <FadeInUp delay={0.3}>
                    <div className="p-12 border-r border-b border-gray-200 bg-[#F3EFE9] flex flex-col justify-between items-start min-h-[400px]">
                        <div>
                            <p className="text-[#A67C52] text-3xl italic mb-6">+More</p>
                            <h3 className="text-4xl text-[#A67C52] italic leading-tight mb-10">
                                Join the <br /> Health Journey
                            </h3>
                        </div>
                        <button className="group flex items-center gap-3 px-10 py-4 border border-[#A67C52] text-[#A67C52] rounded-full text-xs font-bold hover:bg-[#A67C52] hover:text-white transition-all font-sans uppercase tracking-widest">
                            Read all reviews
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>
                </FadeInUp>
            </div>

        </div>
    </section>
);

export default ReviewsSection;
