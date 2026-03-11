import { Link } from 'react-router-dom';
import { ShoppingBag, Youtube, Instagram } from 'lucide-react';

const Footer = () => (
    <footer className="bg-white pt-16 pb-12 px-6 border-t border-black/5">
        <div className="max-w-7xl mx-auto">
            <div className="flex flex-col lg:flex-row justify-between gap-12 mb-12">

                {/* Left: Brand + Legal */}
                <div className="lg:w-1/2">
                    <Link to="/" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="block font-serif text-3xl font-bold tracking-tight mb-8 text-[var(--color-main-heading)]">
                        <img src="./images/logo.png" alt="InBody Logo" className="h-8 w-auto object-contain" />
                    </Link>
                    <div className="text-sm text-[var(--color-sub-text)] space-y-2 mb-12">
                        <p className="font-medium text-[var(--color-main-heading)]">(주)인바디</p>
                        <p>대표이사: 차기철 <span className="mx-2">|</span> 사업자등록번호: 220-81-13603</p>
                        <p>TEL: 02-501-3939 <span className="mx-2">|</span> FAX: 02-6919-2417</p>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 text-sm mb-6">
                        <a href="#" className="font-medium text-[var(--color-main-heading)] hover:text-[var(--color-highlight)] transition-colors">개인정보처리방침</a>
                        <a href="#" className="text-[var(--color-sub-text)] hover:text-[var(--color-highlight)] transition-colors">이메일무단수집거부</a>
                    </div>
                    <p className="text-xs text-[var(--color-sub-text)]">
                        Copyright© 2021 by InBody Co., Ltd. All rights reserved.
                    </p>
                </div>

                {/* Right: Address + Social */}
                <div className="lg:w-1/2 flex flex-col justify-between">
                    <div className="text-sm text-[var(--color-sub-text)] space-y-3 mb-10">
                        <div className="flex flex-col sm:flex-row sm:gap-4">
                            <span className="font-medium text-[var(--color-main-heading)] min-w-[100px]">인바디 본사</span>
                            <span>06106 서울시 강남구 언주로 625 인바디빌딩</span>
                        </div>
                        <div className="flex flex-col sm:flex-row sm:gap-4">
                            <span className="font-medium text-[var(--color-main-heading)] min-w-[100px]">인바디 공장</span>
                            <span>31025 충청남도 천안시 서북구 입장면 흑암길 15</span>
                        </div>
                        <div className="flex flex-col sm:flex-row sm:gap-4">
                            <span className="font-medium text-[var(--color-main-heading)] min-w-[100px]">인바디 벤처센터</span>
                            <span>06313 서울시 강남구 논현로2길 54 인바디벤처센터</span>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <a href="/products" className="flex items-center gap-2 px-4 py-2 rounded-full border border-black/10 hover:border-[var(--color-highlight)] hover:text-[var(--color-highlight)] transition-colors text-sm font-medium">
                            <ShoppingBag className="w-4 h-4" />
                            인바디스토어
                        </a>
                        <div className="flex items-center gap-3">
                            <a href="https://www.youtube.com/channel/UCZVTRLldG5TLwNMqIKCqy8w" target="_blank" rel="noopener noreferrer" aria-label="유튜브" className="w-10 h-10 rounded-full bg-[#FF0000] text-white flex items-center justify-center hover:opacity-90 transition-opacity">
                                <Youtube className="w-5 h-5" />
                            </a>
                            <a href="https://www.instagram.com/inbody_healthcare/" target="_blank" rel="noopener noreferrer" aria-label="인스타그램" className="w-10 h-10 rounded-full bg-[#E4405F] text-white flex items-center justify-center hover:opacity-90 transition-opacity">
                                <Instagram className="w-5 h-5" />
                            </a>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    </footer>
);

export default Footer;
