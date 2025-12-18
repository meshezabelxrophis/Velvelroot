import { motion } from 'framer-motion';

const Hero = () => {
    const scrollToContact = () => {
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section className="relative w-full py-12 lg:py-20 px-4 sm:px-10 overflow-hidden">
            {/* Background Glow */}
            <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.5 }}
                className="absolute top-1/2 left-1/4 -translate-y-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] pointer-events-none"
            />

            <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
                {/* Product Image (Left) */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="order-1 lg:order-1 flex justify-center lg:justify-end"
                >
                    <motion.div
                        whileHover={{ scale: 1.02, rotate: 1 }}
                        transition={{ type: "spring", stiffness: 300 }}
                        className="relative w-full max-w-[500px] aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border border-white/5"
                    >
                        <div
                            className="absolute inset-0 bg-center bg-cover"
                            style={{
                                backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCeT_wzVPQuRRwS--KinycmyA1Y8z7odMjamUXKZ9SFMy4iqKh9wjVfMslTM3n3qFYwlm5xNM1NYT3fi6wU9Xj5t33wyee6GomIhoGjqDKs5Yx8dLe6h04kHUlUvhmIGLBOsjL7lMl3t9oV0cmeHzjD3l4WVvOcn_i4AR_L4qhFwYjDaiVwt-XHmgTY0xvWG1M_4lkKV_4Ag39LCSRAO7zVqGOy96NLeXftxXYFZKqPclDOpE0CdzXNcK3sOQCfLHkv17XTEeeTbIY")'
                            }}
                        />
                    </motion.div>
                </motion.div>

                {/* Text Content (Right) */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="order-2 lg:order-2 flex flex-col gap-6 text-center lg:text-left"
                >
                    <div className="space-y-4">
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.6 }}
                            className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight tracking-tight text-white"
                        >
                            Revitalize Your Hair <br className="hidden lg:block" />
                            in Just <span className="text-gradient">14 Days</span>
                        </motion.h1>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.8 }}
                            className="text-gray-300 text-lg sm:text-xl font-normal leading-relaxed max-w-xl mx-auto lg:mx-0"
                        >
                            Pakistan's #1 Organic blend infused with 7 essential oils. Stop hair fall and reclaim your confidence.
                        </motion.h2>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 1 }}
                        className="pt-4 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
                    >
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={scrollToContact}
                            className="bg-primary hover:bg-primary/90 text-background-dark text-base sm:text-lg font-bold px-8 py-4 rounded-full transition-all glow-primary"
                        >
                            GET 50% OFF TODAY
                        </motion.button>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.6, delay: 1.2 }}
                        className="flex items-center justify-center lg:justify-start gap-2 text-sm text-gray-400 pt-2"
                    >
                        <span className="material-symbols-outlined text-primary text-lg">check_circle</span>
                        <span>Over 10,000+ Happy Customers</span>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
