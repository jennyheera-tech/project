import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Plus } from 'lucide-react';
import { productList } from '../constants/data';

gsap.registerPlugin(ScrollTrigger);

const Home = () => {
    const gridRef = useRef(null);
    const scrollContainerRef = useRef(null);
    const [scrollProgress, setScrollProgress] = useState(0);

    // Drag to scroll variables
    const [isDragging, setIsDragging] = useState(false);
    const [startX, setStartX] = useState(0);
    const [scrollLeft, setScrollLeft] = useState(0);
    const [isScrolling, setIsScrolling] = useState(false);
    const scrollTimeout = useRef(null);

    const handleScroll = (e) => {
        const target = e.currentTarget;
        const progress = (target.scrollLeft / (target.scrollWidth - target.clientWidth)) * 100;
        setScrollProgress(progress || 0);
    };

    // Drag Event Handlers
    const handleMouseDown = (e) => {
        const container = scrollContainerRef.current;
        if (!container) return;

        setIsDragging(true);
        // 드래그 시작 시 부드러운 스크롤 잠시 끄기 (반응성 때문)
        container.style.scrollBehavior = 'auto';

        const rect = container.getBoundingClientRect();
        setStartX(e.clientX - rect.left);
        setScrollLeft(container.scrollLeft);
    };

    const stopDragging = () => {
        setIsDragging(false);
        const container = scrollContainerRef.current;
        if (container) {
            container.style.scrollBehavior = 'smooth';
        }
    };

    const handleMouseMove = (e) => {
        if (!isDragging) return;
        const container = scrollContainerRef.current;
        if (!container) return;

        e.preventDefault();
        const rect = container.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const walk = (x - startX) * 1.8; // 드래그 속도 조절
        container.scrollLeft = scrollLeft - walk;
    };

    useEffect(() => {
        window.scrollTo(0, 0);

        const scrollContainer = scrollContainerRef.current;

        const onWheel = (e) => {
            if (!scrollContainer) return;

            // 터치패드의 의도적인 수평 스크롤은 브라우저에 맡김
            if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;

            // 수직 휠 입력을 수평 스크롤로 전환
            e.preventDefault();
            scrollContainer.scrollLeft += e.deltaY;

            setIsScrolling(true);
            if (scrollTimeout.current) clearTimeout(scrollTimeout.current);
            scrollTimeout.current = setTimeout(() => {
                setIsScrolling(false);
            }, 150);
        };

        if (scrollContainer) {
            scrollContainer.addEventListener('wheel', onWheel, { passive: false });
        }

        const ctx = gsap.context(() => {
            // Hero Animations
            gsap.from('.hero-content > *', {
                y: 60, opacity: 0, duration: 1.2, stagger: 0.2, ease: 'power4.out',
            });
            gsap.from('.hero-image', {
                scale: 1.1, opacity: 0, duration: 2, ease: 'power2.out',
            });

            // Product Cards Animations
            const cards = gridRef.current?.querySelectorAll('.product-card');
            if (cards) {
                gsap.fromTo(cards,
                    { y: 60, opacity: 0 },
                    {
                        y: 0, opacity: 1, duration: 1, stagger: 0.1, ease: 'power3.out',
                        scrollTrigger: {
                            trigger: '.product-grid-section',
                            start: 'top 85%',
                            toggleActions: 'play none none none',
                        },
                    }
                );
            }

            // Featured Sections
            gsap.utils.toArray('.featured-section').forEach((section) => {
                gsap.from(section.querySelectorAll('.animate-item'), {
                    y: 50, opacity: 0, duration: 1, stagger: 0.2, ease: 'power3.out',
                    scrollTrigger: { trigger: section, start: 'top 75%' },
                });
            });
        });

        return () => {
            if (scrollContainer) {
                scrollContainer.removeEventListener('wheel', onWheel);
            }
            ctx.revert();
        };
    }, []);

    return (
        <div className="pt-20 bg-[var(--color-primary-bg)] min-h-screen font-sans overflow-x-hidden">

            {/* Hero */}
            <section className="relative h-[90vh] bg-[var(--color-dark-accent)] flex flex-col items-center justify-center text-white overflow-hidden">
                <div className="absolute inset-0 z-0 opacity-40">
                    <img
                        src="./images/visual03.png"
                        alt="Hero Background"
                        className="w-full h-full object-cover hero-image"
                        referrerPolicy="no-referrer"
                    />
                </div>
                <div className="relative z-10 text-center hero-content max-w-4xl px-6">
                    <p className="uppercase tracking-[0.3em] text-[10px] mb-8 opacity-70 font-medium">Precision in every detail</p>
                    <h1 className="text-6xl md:text-8xl lg:text-[110px] font-serif leading-none mb-10 tracking-tighter">
                        INBODY<br />
                        <span className="italic font-light">COLLECTION</span>
                    </h1>
                    <p className="text-sm md:text-base opacity-60 max-w-lg mx-auto leading-relaxed mb-12 font-light">
                        Experience the gold standard of body composition analysis.
                        Designed for those who demand accuracy and elegance in their health journey.
                    </p>
                    <button className="group flex items-center gap-3 text-xs uppercase tracking-widest font-bold border-b border-white/30 pb-2 hover:border-white transition-all mx-auto">
                        Shop all collection
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                </div>
                <div className="absolute bottom-12 right-12 flex items-center gap-4 text-[10px] tracking-widest opacity-40">
                    <span>01</span><div className="w-12 h-[1px] bg-white" /><span>02</span><span>03</span>
                </div>
            </section>

            {/* Product Grid */}
            <section className="py-32 px-6 product-grid-section">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-16">
                    {/* Vertical sidebar */}
                    <div className="hidden md:block w-12 relative">
                        <div className="sticky top-40 flex flex-col items-center">
                            <span className="[writing-mode:vertical-rl] rotate-180 text-[10px] uppercase tracking-[0.4em] font-bold text-[var(--color-highlight)] whitespace-nowrap">
                                Shop all products
                            </span>
                            <div className="w-[1px] h-24 bg-[var(--color-highlight)]/30 mt-8" />
                        </div>
                    </div>

                    <div className="flex-1 min-w-0">
                        <div className="mb-16">
                            <h2 className="text-3xl md:text-4xl font-serif mb-4">
                                New in selection<br /><span className="italic">of PRODUCTS</span>
                            </h2>
                        </div>

                        {/* Scroll Container */}
                        <div
                            ref={scrollContainerRef}
                            onScroll={handleScroll}
                            onMouseDown={handleMouseDown}
                            onMouseLeave={stopDragging}
                            onMouseUp={stopDragging}
                            onMouseMove={handleMouseMove}
                            className={`overflow-x-auto hide-scrollbar select-none
                                ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}
                                ${!isDragging && !isScrolling ? 'snap-x snap-proximity scroll-smooth' : ''}`}
                        >
                            <div ref={gridRef} className="flex gap-8 pb-12 w-max pointer-events-auto">
                                {productList.map((product, i) => (
                                    <div key={i} className="product-card w-[280px] md:w-[320px] snap-start group opacity-0">
                                        <div className="relative aspect-[3/4] overflow-hidden mb-6 bg-white shadow-sm">
                                            <img
                                                src={product.img}
                                                alt={product.name}
                                                draggable="false"
                                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                                referrerPolicy="no-referrer"
                                            />
                                            <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                                <Plus className="w-4 h-4 text-[var(--color-main-heading)]" />
                                            </div>
                                        </div>
                                        <div className="space-y-1">
                                            <h3 className="text-xs uppercase tracking-widest font-bold text-[var(--color-main-heading)]">{product.name}</h3>
                                            <p className="text-[10px] text-[var(--color-sub-text)] italic">by InBody Korea</p>
                                            <p className="text-xs font-medium text-[var(--color-highlight)] pt-2">{product.price}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Scroll progress bar */}
                        <div className="w-full h-[1px] bg-black/5 relative">
                            <div
                                className="absolute top-0 left-0 h-[1px] bg-[var(--color-main-heading)] transition-all duration-150"
                                style={{ width: `${Math.max(5, scrollProgress)}%` }}
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Featured Sections (DIAL, FIT, BUSINESS) */}


            <section className="featured-section py-20 px-6">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12 md:gap-32">
                    <div className="w-full md:w-1/2 animate-item">
                        <div className="relative aspect-[4/5] overflow-hidden rounded-sm shadow-xl">
                            <img src="./images/pro01.png" alt="InBody Dial" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                        </div>
                    </div>
                    <div className="w-full md:w-1/2 space-y-8 animate-item flex flex-col items-center md:items-start text-center md:text-left">
                        <h2 className="text-6xl md:text-8xl font-serif tracking-tighter">DIAL</h2>
                        <p className="text-sm text-[var(--color-sub-text)] leading-relaxed max-w-md font-light whitespace-pre-line">
                            {'New 프리미엄 가정용 인바디\n모두가 원하던 더 건강한 미래를 밸런스로 완성합니다. \n손잡이 전극을 통해 상·하체 체성분을 정밀 측정하고 앱과 연동해\n근육량·체지방률 등 핵심 지표를 체계적으로 관리할 수 있습니다.'}
                        </p>
                        <Link to="/products" className="group flex items-center gap-3 text-xs uppercase tracking-widest font-bold border-b border-black/20 pb-2 hover:border-black transition-all">
                            Shop all Dial
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </div>
                </div>
            </section>
            {/* Featured: FIT */}

            <section className="featured-section py-20 px-6 bg-[var(--color-secondary-bg)]">

                <div className="max-w-7xl mx-auto flex flex-col md:flex-row-reverse items-center gap-12 md:gap-32">

                    <div className="w-full md:w-1/2 animate-item">

                        <div className="relative aspect-[4/5] overflow-hidden rounded-sm shadow-xl">

                            <img src="./images/pro03.png" alt="InBody Fit" className="w-full h-full object-cover" referrerPolicy="no-referrer" />

                        </div>

                    </div>

                    <div className="w-full md:w-1/2 space-y-8 animate-item flex flex-col items-center md:items-start text-center md:text-left">

                        <h2 className="text-6xl md:text-8xl font-serif tracking-tighter">FIT</h2>

                        <p className="text-sm text-[var(--color-sub-text)] leading-relaxed max-w-md font-light whitespace-pre-line">

                            {'KES 2024 혁신상 수상\n인공지능과 빅데이터, 인바디의 기술적 노하우를 경험하세요.\n가볍고 간편하게 사용할 수 있으며 기본 체성분 데이터를 앱과\n연동해 일상 속에서 손쉽게 건강을 관리할 수 있습니다.'}

                        </p>

                        <Link to="/products" className="group flex items-center gap-3 text-xs uppercase tracking-widest font-bold border-b border-black/20 pb-2 hover:border-black transition-all">

                            Shop all Fit

                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />

                        </Link>

                    </div>

                </div>

            </section>



            {/* Featured: BUSINESS */}

            <section className="featured-section py-32 px-6">

                <div className="max-w-5xl mx-auto text-center space-y-16">

                    <div className="animate-item">

                        <h2 className="text-6xl md:text-9xl font-serif tracking-tighter mb-8">BUSINESS</h2>

                        <p className="text-sm text-[var(--color-sub-text)] leading-relaxed max-w-xl mx-auto font-light whitespace-pre-line">

                            {'인바디 BUSINESS는 메디컬, 영양, 피트니스, 재활 등\n각 전문 분야의 기능적 필수품에서 전문성을 상징하는 제품입니다.'}

                        </p>

                    </div>

                    <div className="animate-item relative aspect-video overflow-hidden rounded-sm shadow-2xl">

                        <img src="./images/visual04.png" alt="BWA Professional" className="w-full h-full object-cover" referrerPolicy="no-referrer" />

                    </div>

                    <div className="animate-item">

                        <button className="group flex items-center gap-3 text-xs uppercase tracking-widest font-bold border-b border-black/20 pb-2 hover:border-black transition-all mx-auto">

                            Explore BUSINESS Series

                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />

                        </button>

                    </div>

                </div>

            </section>

            <div className="h-32" />
        </div>
    );
};

export default Home;