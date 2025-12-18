import { motion } from 'framer-motion';

const CallToAction = () => {
    const whatsappNumber = '+923001234567';
    const whatsappLink = `https://wa.me/${whatsappNumber}?text=Hi! I'm interested in VelvetRoot Miracle Growth Oil`;

    return (
        <section id="contact" className="py-20 px-4 sm:px-10 relative overflow-hidden">
            {/* Background Glow */}
            <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5 }}
                className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[100px] pointer-events-none translate-y-1/2 translate-x-1/4"
            />

            <div className="max-w-[720px] mx-auto text-center relative z-10">
                <motion.h2
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-3xl sm:text-4xl font-bold text-white mb-4"
                >
                    Ready to transform your hair?
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="text-primary text-lg font-medium mb-8 bg-primary/10 inline-block px-4 py-1 rounded-full border border-primary/20"
                >
                    ⚠️ Limited stock available
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="flex flex-col items-center gap-6"
                >
                    <motion.a
                        href={whatsappLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="w-full sm:w-auto flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#20b858] text-white text-lg font-bold px-8 py-4 rounded-full transition-all shadow-lg"
                    >
                        <span className="material-symbols-outlined text-2xl">chat</span>
                        ORDER VIA WHATSAPP
                    </motion.a>

                    <div className="flex flex-col sm:flex-row items-center gap-6 text-gray-400 text-sm mt-4">
                        <motion.a
                            href={whatsappLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ scale: 1.05, color: '#ffffff' }}
                            className="flex items-center gap-2 hover:text-white transition-colors"
                        >
                            <span className="material-symbols-outlined text-base">call</span>
                            +92 300 1234567
                        </motion.a>
                        <span className="hidden sm:block text-gray-600">•</span>
                        <motion.a
                            href="mailto:hello@velvetroot.pk"
                            whileHover={{ scale: 1.05, color: '#ffffff' }}
                            className="flex items-center gap-2 hover:text-white transition-colors"
                        >
                            <span className="material-symbols-outlined text-base">mail</span>
                            hello@velvetroot.pk
                        </motion.a>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default CallToAction;
