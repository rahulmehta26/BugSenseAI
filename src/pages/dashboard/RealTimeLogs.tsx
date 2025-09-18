import { IconTerminal } from "@tabler/icons-react";
import { motion } from "motion/react";
import { logEntries } from "../../content/dashboard";

const RealTimeLogs = () => {
    return (
        <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-full lg:w-1/4 p-6"
        >
            <div className="border border-terminal-border rounded-lg hover:border-neon-green/50 transition-colors duration-200 hover:shadow-[var(--box-shadow-neon)] bg-terminal-panel h-auto"

            >
                <div className="p-4 border-b border-terminal-border">
                    <div className="flex items-center space-x-2">
                        <IconTerminal className="w-5 h-5 text-neon-green" />
                        <h3 className="font-mono font-semibold text-terminal-text">Real-time Logs</h3>
                    </div>
                </div>
                <div className="p-4 h-96 overflow-y-auto">
                    <div className="space-y-2 font-mono text-xs">
                        {logEntries?.map((entry, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className="flex items-start space-x-2"
                            >
                                <span className="text-terminal-dim">{entry.time}</span>
                                <span className={`
                      ${entry.type === 'AI' ? 'text-neon-green' : ''}
                      ${entry.type === 'INFO' ? 'text-blue-400' : ''}
                      ${entry.type === 'SUGGESTION' ? 'text-yellow-400' : ''}
                    `}>
                                    [{entry.type}]
                                </span>
                                <span className="text-terminal-text">{entry.message}</span>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </motion.div>
    )
}

export default RealTimeLogs