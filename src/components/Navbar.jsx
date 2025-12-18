import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToContact = () => {
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            className={`sticky top-0 z-50 w-full border-b backdrop-blur-md transition-all duration-300 ${scrolled
                    ? 'border-white/20 bg-background-dark/95 shadow-lg'
                    : 'border-white/10 bg-background-dark/80'
                }`}
        >
            <div className="max-w-[1280px] mx-auto px-4 sm:px-10 py-3 flex items-center justify-between">
                <motion.div
                    className="flex items-center gap-3"
                    whileHover={{ scale: 1.05 }}
                >
                    <div className="text-primary">
                        <span className="material-symbols-outlined text-3xl">spa</span>
                    </div>
                    <h2 className="text-white text-lg font-bold tracking-tight">VelvetRoot</h2>
                </motion.div>
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={scrollToContact}
                    className="bg-primary hover:bg-primary/90 transition-colors text-background-dark font-bold text-sm px-6 py-2 rounded-full"
                >
                    Buy Now
                </motion.button>
            </div>
        </motion.nav>
    );
};

export default Navbar;
