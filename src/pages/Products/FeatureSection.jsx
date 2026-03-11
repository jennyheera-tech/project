import { useState } from 'react';
import { motion } from 'motion/react';
import FadeInUp from '../../components/common/FadeInUp';

const FeatureSection = () => {
    const [selectedProduct, setSelectedProduct] = useState('InBodyDial');
    const [selectedBusiness, setSelectedBusiness] = useState('Illustration');

    const productImages = {
        InBodyDial: './images/product01.png',
        InBodyBegie: './images/product02.png',
        InBodyFit: './images/product03.png',
    };

    const businessImages = {
        Illustration: './images/Business01.png',
        Photography: './images/Business02.png',
    };

    return (
        <section className="bg-[#FAF9F6] py-32 px-6 font-sans">
            <div className="max-w-7xl mx-auto space-y-32">

                {/* ─── Find Your Product ─── */}
                <FadeInUp>
                    <div className="flex flex-col md:flex-row items-center gap-16">
                        <div className="flex-1 space-y-8">
                            <h2 className="text-4xl md:text-5xl font-serif font-semibold text-gray-800">Find Your Product</h2>
                            <p className="text-lg text-gray-500 leading-relaxed max-w-md">
                                사용 목적과 라이프스타일에 맞는 가정용 인바디를 선택해 집에서도 정확한 체성분 측정과 체계적인 건강 관리를 시작하세요.
                            </p>
                            <button className="px-8 py-3 bg-gray-100 rounded-full text-sm font-medium hover:bg-gray-200 transition-colors">
                                More details
                            </button>
                            <div className="pt-8 border-t border-dashed border-gray-300">
                                <ul className="text-xs text-gray-600 space-y-3">
                                    {['트리플 주파수', '다양하고 정확한 측정', '온 가족이 쉽고 간편하게'].map((item) => (
                                        <li key={item} className="flex items-center gap-2">
                                            <div className="w-1 h-1 bg-gray-400 rounded-full" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        <div className="flex-1 relative">
                            <div className="rounded-[40px] overflow-hidden shadow-2xl bg-gray-200 aspect-[4/3]">
                                <motion.img
                                    key={selectedProduct}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ duration: 0.5 }}
                                    src={productImages[selectedProduct]}
                                    alt={selectedProduct}
                                    className="w-full h-full object-cover"
                                    crossOrigin="anonymous"
                                />
                            </div>
                            {/* Pill switcher */}
                            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-black/70 backdrop-blur-md px-3 py-2 rounded-full flex gap-1 shadow-lg">
                                {Object.keys(productImages).map((key) => (
                                    <button
                                        key={key}
                                        onClick={() => setSelectedProduct(key)}
                                        className={`${selectedProduct === key ? 'bg-white text-black' : 'text-white opacity-60 hover:opacity-100'} px-6 py-2 rounded-full text-xs font-bold transition-all`}
                                    >
                                        {key}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </FadeInUp>

                {/* ─── Find Your Business ─── */}
                <FadeInUp delay={0.2}>
                    <div className="flex flex-col md:flex-row-reverse items-center gap-16">
                        <div className="flex-1 space-y-8">
                            <h2 className="text-4xl md:text-5xl font-serif font-semibold text-gray-800">Find Your Business</h2>
                            <p className="text-lg text-gray-500 leading-relaxed max-w-md">
                                의료인과 전문가를 위한 다양한 인바디 라인업으로 정밀한 체성분 분석과 진단·상담을 효과적으로 지원합니다.
                            </p>
                            <button className="px-8 py-3 bg-gray-100 rounded-full text-sm font-medium hover:bg-gray-200 transition-colors">
                                More details
                            </button>
                            <div className="pt-8 border-t border-dashed border-gray-300">
                                <ul className="text-xs text-gray-600 space-y-3">
                                    {['데이터 백업', '우수한 시인성의 대형화면', '이동용 카트'].map((item) => (
                                        <li key={item} className="flex items-center gap-2">
                                            <div className="w-1 h-1 bg-gray-400 rounded-full" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        <div className="flex-1 relative">
                            <div className="rounded-[40px] overflow-hidden shadow-2xl bg-gray-200 aspect-[4/3]">
                                <motion.img
                                    key={selectedBusiness}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ duration: 0.5 }}
                                    src={businessImages[selectedBusiness]}
                                    alt={selectedBusiness}
                                    className="w-full h-full object-cover"
                                    crossOrigin="anonymous"
                                />
                            </div>
                            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-black/70 backdrop-blur-md px-2 py-1.5 rounded-full flex shadow-lg">
                                {[{ key: 'Illustration', label: 'InBody' }, { key: 'Photography', label: 'BWA' }].map(({ key, label }) => (
                                    <button
                                        key={key}
                                        onClick={() => setSelectedBusiness(key)}
                                        className={`${selectedBusiness === key ? 'bg-white text-black' : 'text-white opacity-60 hover:opacity-100'} px-10 py-2 rounded-full text-xs font-bold transition-all`}
                                    >
                                        {label}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </FadeInUp>

            </div>
        </section>
    );
};

export default FeatureSection;
