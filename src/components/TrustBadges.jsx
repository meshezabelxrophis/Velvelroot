import { motion } from 'framer-motion';

const TrustBadges = () => {
    const badges = [
        { icon: 'verified_user', text: '100% Organic Certified' },
        { icon: 'flag', text: 'Made in Pakistan' },
        { icon: 'local_shipping', text: 'Free Delivery Nationwide' }
    ];

    return (
        <section className="py-8 bg-background-dark border-b border-white/5">
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="max-w-[1280px] mx-auto px-4 flex flex-wrap justify-center gap-8 sm:gap-16"
            >
                {badges.map((badge, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ scale: 1.05 }}
                        className="flex items-center gap-2 text-gray-300 cursor-default"
                    >
                        <span className="material-symbols-outlined text-primary">{badge.icon}</span>
                        <span className="font-medium">{badge.text}</span>
                    </motion.div>
                ))}
            </motion.div>
        </section>
    );
};

export default TrustBadges;
