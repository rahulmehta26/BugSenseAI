import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import Features from "./Features";
import GlowButton from "../../components/ui/glowButton";
import HowItWorks from "./HowItWorks";
import Terminal from "./Terminal";
import HomeCTA from "./HomeCTA";
import TypeWritingText from "../../animations/TypeWritingText";


const Home = () => {

    const navigate = useNavigate();

    return (
        <section className="min-h-screen bg-terminal-bg">
            <motion.section
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
                className="relative min-h-screen flex items-center justify-center px-4"
            >
                <div className="max-w-4xl mx-auto text-center">
                    <motion.div
                        initial={{ y: -50, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.2, duration: 0.8 }}
                        className="border border-terminal-border rounded-lg p-8 bg-terminal-panel shadow-terminal mb-8"
                    >
                        <div className="flex items-center mb-4">
                            <div className="flex space-x-2 mb-4">
                                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                                <div className="w-3 h-3 rounded-full bg-neon-green"></div>
                            </div>
                        </div>
                        <h1 className="text-4xl md:text-6xl font-mono font-bold text-neon-green mb-6">
                            Welcome to BugSenseAI
                        </h1>

                        <TypeWritingText />

                        <div className="flex flex-col sm:flex-row gap-4 justify-center">

                            <GlowButton title="Start Now" onClick={() => navigate("/dashboard")} />

                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => navigate('/dashboard')}
                                className="px-8 py-3 cursor-pointer border-2 border-neon-green text-neon-green font-mono font-semibold rounded-lg hover:bg-neon-green hover:text-terminal-bg transition-all duration-200"
                            >
                                Go to Dashboard
                            </motion.button>
                        </div>
                    </motion.div>
                </div>
            </motion.section>

            <Features />

            <HowItWorks />

            <Terminal />

            <HomeCTA />

        </section>
    )
}

export default Home