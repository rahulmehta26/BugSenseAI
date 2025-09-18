import { IconBrain } from "@tabler/icons-react"
import { motion } from "motion/react"
import { aiSuggestions, getPriorityColor } from "../../content/dashboard"

const Suggestion = () => {
    return (
        <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="w-full lg:w-1/4 p-6"
        >
            <div className="border border-terminal-border  hover:border-neon-green/50 transition-colors duration-200 hover:shadow-[var(--box-shadow-neon)] rounded-lg bg-terminal-panel">
                <div className="p-4 border-b border-terminal-border">
                    <div className="flex items-center space-x-2">
                        <IconBrain className="w-5 h-5 text-neon-green" />
                        <h3 className="font-mono font-semibold text-terminal-text">AI Suggestions</h3>
                    </div>
                </div>
                <div className="p-4 space-y-4">
                    {aiSuggestions?.map((suggestion, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.7 + index * 0.1 }}
                            className="border border-terminal-border/50 rounded-lg p-3 hover:border-neon-green/30 transition-colors"
                        >
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-neon-green font-mono text-xs font-semibold">
                                    {suggestion.type}
                                </span>
                                <span className={`text-xs font-mono ${getPriorityColor(suggestion.priority)}`}>
                                    {suggestion.priority}
                                </span>
                            </div>
                            <p className="text-terminal-text text-sm leading-relaxed">
                                {suggestion.message}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </motion.div>
    )
}

export default Suggestion