import { IconArrowRight, IconBolt, IconCircleCheck, IconGitBranch } from "@tabler/icons-react";
import { motion } from "motion/react";

const HowItWorks = () => {
    return (
        <section className="py-20 px-4 bg-terminal-panel">
            <div className="max-w-6xl mx-auto">
                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-3xl md:text-4xl font-mono font-bold text-center text-neon-green mb-12"
                >
                    How It Works
                </motion.h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                        { icon: IconGitBranch, title: 'Connect GitHub Repo', description: 'Link your repository' },
                        { icon: IconBolt, title: 'AI Analysis', description: 'Smart code scanning' },
                        { icon: IconCircleCheck, title: 'Get Insights', description: 'Receive fix suggestions' }
                    ]?.map((step, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.2, duration: 0.6 }}
                            className="text-center relative"
                        >
                            <div className="w-16 h-16 mx-auto mb-4 rounded-full border-2 border-neon-green flex items-center justify-center bg-terminal-bg">
                                <step.icon className="w-8 h-8 text-neon-green" />
                            </div>
                            <h3 className="text-xl font-mono font-semibold text-terminal-text mb-2">
                                {step.title}
                            </h3>
                            <p className="text-terminal-dim">{step.description}</p>
                            {index < 2 && (
                                <IconArrowRight className="hidden md:block absolute top-8 -right-4 w-6 h-6 text-neon-green" />
                            )}
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default HowItWorks