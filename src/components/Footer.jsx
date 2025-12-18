import { motion } from 'framer-motion';

const Footer = () => {
    return (
        <footer className="py-6 border-t border-white/5 text-center text-gray-500 text-xs">
            <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
            >
                © 2025 VelvetRoot. All rights reserved.
            </motion.p>
        </footer>
    );
};

export default Footer;
