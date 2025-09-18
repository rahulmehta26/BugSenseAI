import { motion } from "motion/react"
import GlowButton from "../../components/ui/glowButton"
import { useNavigate } from "react-router-dom";

const HomeCTA = () => {

    const navigate = useNavigate();

    return (

        <section className="py-20 px-4 bg-terminal-panel">
            <div className="max-w-4xl mx-auto text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="text-3xl md:text-4xl font-mono font-bold text-neon-green mb-4">
                        Ready to Fix Bugs with AI?
                    </h2>
                    <p className="text-terminal-dim mb-8 text-lg">
                        Connect your repo and let AI do the rest!
                    </p>

                    <GlowButton title="Go to Dashboard" onClick={() => navigate('/dashboard')} />

                </motion.div>
            </div>
        </section>
    )
}

export default HomeCTA