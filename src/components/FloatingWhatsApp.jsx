import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const FloatingWhatsApp = () => {
    const [isVisible, setIsVisible] = useState(false);
    const whatsappNumber = '+923001234567';
    const whatsappLink = `https://wa.me/${whatsappNumber}?text=Hi! I'm interested in VelvetRoot Miracle Growth Oil`;

    useEffect(() => {
        const handleScroll = () => {
            setIsVisible(window.scrollY > 300);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-lg hover:shadow-2xl transition-shadow"
                >
                    <span className="material-symbols-outlined text-white text-2xl">chat</span>
                </motion.a>
            )}
        </AnimatePresence>
    );
};

export default FloatingWhatsApp;
