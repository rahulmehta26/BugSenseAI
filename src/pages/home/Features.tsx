import { motion } from "motion/react";
import { features } from "../../content/features"

const Features = () => {
    return (
        <section className="py-20 px-4">
            <div className="max-w-6xl mx-auto">

                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0, }}
                    transition={{ duration: 0.6 }}
                    className="text-3xl md:text-4xl font-mono font-bold text-center text-neon-green mb-12"
                >
                    Features
                </motion.h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {features?.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            whileHover={{
                                scale: 1.05,
                                boxShadow: '0 0 30px rgba(0, 255, 136, 0.3)',
                            }}
                            transition={{
                                delay: index * 0.1,
                                duration: 0.6,
                                scale: { duration: 0.2 },
                                boxShadow: { duration: 0.2 }
                            }}

                            className="border border-terminal-border rounded-lg p-6 bg-terminal-panel hover:border-neon-green transition-all duration-200"
                        >
                            <feature.icon className="w-8 h-8 text-neon-green mb-4" />
                            <h3 className="text-xl font-mono font-semibold text-terminal-text mb-2">
                                {feature.title}
                            </h3>
                            <p className="text-terminal-dim">
                                {feature.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Features