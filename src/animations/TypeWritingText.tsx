import { motion } from 'motion/react'
import BlinkingEffect from './BlinkingEffect'

const TypeWritingText = () => {

    const fullText = 'AI-powered Bug Tracking & Insights'
    const splittedText = fullText.split('')

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-xl md:text-2xl font-mono text-terminal-text flex items-center justify-center mb-8 h-8"
        >
            <motion.span
                initial="hidden"
                animate="visible"
                variants={{
                    hidden: {},
                    visible: {
                        transition: {
                            staggerChildren: 0.05
                        }
                    }
                }}
            >
                {splittedText.map((char, index) => (
                    <motion.span
                        key={index}
                        variants={{
                            hidden: { opacity: 0 },
                            visible: { opacity: 1 }
                        }}
                    >
                        {char}
                    </motion.span>
                ))}

                <BlinkingEffect title='|' className="ml-1" />

            </motion.span>
        </motion.div>
    )
}

export default TypeWritingText