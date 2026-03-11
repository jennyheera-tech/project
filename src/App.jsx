import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Products from './pages/Products';
import Technology from './pages/Technology';
import Support from './pages/Support';

export default function App() {
    return (
        <Router>
            <div className="min-h-screen bg-[var(--color-primary-bg)] text-[var(--color-main-heading)] font-sans overflow-hidden">
                <Header />
                <main>
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/about" element={<About />} />
                        <Route path="/products" element={<Products />} />
                        <Route path="/technology" element={<Technology />} />
                        <Route path="/support" element={<Support />} />
                    </Routes>
                </main>
                <Footer />
            </div>
        </Router>
    );
}
