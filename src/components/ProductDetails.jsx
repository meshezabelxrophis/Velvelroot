import { motion } from 'framer-motion';

const ProductDetails = () => {
    const features = [
        {
            icon: 'eco',
            title: '100% Chemical-Free',
            description: 'Pure nature, zero toxins.'
        },
        {
            icon: 'block',
            title: 'Stops Hair Fall',
            description: 'Fortifies roots instantly.'
        },
        {
            icon: 'water_drop',
            title: 'Non-Greasy Formula',
            description: 'Lightweight & absorbent.'
        },
        {
            icon: 'ac_unit',
            title: 'Anti-Dandruff Shield',
            description: 'Clear scalp, healthy hair.'
        }
    ];

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
    };

    return (
        <section className="py-16 px-4 sm:px-10 bg-white/5 backdrop-blur-sm border-y border-white/5">
            <div className="max-w-[960px] mx-auto flex flex-col items-center text-center">
                <motion.h3
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-primary text-sm font-bold uppercase tracking-widest mb-2"
                >
                    Limited Time Offer
                </motion.h3>

                <motion.h2
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="text-white text-3xl sm:text-4xl font-bold mb-8"
                >
                    VelvetRoot Miracle Growth Oil
                </motion.h2>

                {/* Pricing Block */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    whileHover={{ scale: 1.02 }}
                    className="flex items-baseline gap-4 mb-12 bg-white/5 px-8 py-4 rounded-2xl border border-white/10"
                >
                    <span className="text-gray-400 text-xl font-medium line-through decoration-red-500/60 decoration-2">
                        Rs. 2,500
                    </span>
                    <span className="text-primary text-5xl font-bold tracking-tight">Rs. 1,199</span>
                </motion.div>

                {/* Features Grid */}
                <motion.div
                    variants={container}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full"
                >
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            variants={item}
                            whileHover={{ y: -5, borderColor: 'rgba(48, 232, 122, 0.5)' }}
                            className="flex flex-col items-center p-6 rounded-2xl bg-white/5 border border-white/5 hover:border-primary/50 transition-colors group"
                        >
                            <motion.div
                                whileHover={{ scale: 1.1, rotate: 5 }}
                                className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-4 transition-transform"
                            >
                                <span className="material-symbols-outlined">{feature.icon}</span>
                            </motion.div>
                            <h4 className="text-white font-bold mb-1">{feature.title}</h4>
                            <p className="text-gray-400 text-sm">{feature.description}</p>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default ProductDetails;
