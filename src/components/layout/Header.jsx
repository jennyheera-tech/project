import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { navLinks } from '../../constants/data';

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const location = useLocation();

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-[var(--color-primary-bg)]/80 backdrop-blur-md border-b border-[var(--color-main-heading)]/5">
            <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
                {/* Logo */}
                <Link to="/" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="font-serif text-2xl font-bold tracking-tight text-[var(--color-main-heading)]">
                    <img src="./images/logo.png" alt="InBody Logo" className="h-8 w-auto object-contain" />
                </Link>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center space-x-10 text-sm font-medium text-[var(--color-sub-text)]">
                    {navLinks.map((link) => (
                        link.path.startsWith('#') || link.path.includes('/#') ? (
                            <a key={link.name} href={link.path} className="hover:text-[var(--color-main-heading)] transition-colors">
                                {link.name}
                            </a>
                        ) : (
                            <Link
                                key={link.name}
                                to={link.path}
                                className={`hover:text-[var(--color-main-heading)] transition-colors ${location.pathname === link.path ? 'text-[var(--color-main-heading)] font-semibold' : ''
                                    }`}
                            >
                                {link.name}
                            </Link>
                        )
                    ))}
                </div>

                {/* CTA Button */}
                <div className="hidden md:block">
                    <button className="bg-[var(--color-cta-bg)] text-[var(--color-cta-text)] px-6 py-2.5 rounded-full text-sm font-medium hover:bg-[#8A6541] transition-colors">
                        Get Started
                    </button>
                </div>

                {/* Mobile Hamburger */}
                <button
                    className="md:hidden text-[var(--color-main-heading)]"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    aria-label="메뉴 열기/닫기"
                >
                    {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="fixed inset-0 z-40 bg-[var(--color-primary-bg)] pt-24 px-6 md:hidden">
                    <div className="flex flex-col space-y-6 text-xl font-serif">
                        {navLinks.map((link) => (
                            link.path.startsWith('#') || link.path.includes('/#') ? (
                                <a key={link.name} href={link.path} onClick={() => setIsMenuOpen(false)}>
                                    {link.name}
                                </a>
                            ) : (
                                <Link key={link.name} to={link.path} onClick={() => setIsMenuOpen(false)}>
                                    {link.name}
                                </Link>
                            )
                        ))}
                        <button className="bg-[var(--color-cta-bg)] text-[var(--color-cta-text)] px-6 py-3 rounded-full text-lg font-sans mt-4 w-fit">
                            Get Started
                        </button>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Header;
