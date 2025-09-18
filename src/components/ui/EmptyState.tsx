import React from 'react';
import { motion } from 'framer-motion';
import { IconDatabase, IconGitBranch, IconRefresh, IconTerminal } from '@tabler/icons-react';

interface EmptyStateProps {
    title?: string;
    subtitle?: string;
    buttonText?: string;
    onRefresh?: () => void;
    icon?: 'terminal' | 'database' | 'git' | 'cursor';
    showButton?: boolean;
}


const EmptyState: React.FC<EmptyStateProps> = ({
    title = "No Data Available",
    subtitle = "Looks like there are no issues or logs yet. Try refreshing or connecting your repo.",
    buttonText = "Refresh Data",
    onRefresh,
    icon = 'cursor',
    showButton = true
}) => {

    const getIcon = () => {

        switch (icon) {
            case 'terminal':
                return <IconTerminal className="w-16 h-16 text-neon-green" />;
            case 'database':
                return <IconDatabase className="w-16 h-16 text-neon-green" />;
            case 'git':
                return <IconGitBranch className="w-16 h-16 text-neon-green" />;
            case 'cursor':
            default:
                return (
                    <div className="text-6xl font-mono text-neon-green">
                        <motion.span
                            animate={{ opacity: [1, 0, 1] }}
                            transition={{
                                duration: 1.2,
                                repeat: Infinity,
                                ease: "easeInOut"
                            }}
                        >
                            |
                        </motion.span>
                    </div>
                );
        }
    };

    const handleRefresh = () => {
        if (onRefresh) {
            onRefresh();
        } else {
            window.location.reload();
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="flex items-center justify-center min-h-[400px] p-8"
        >
            <div className="max-w-md w-full">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="border border-terminal-border rounded-lg bg-terminal-panel shadow-neon overflow-hidden"
                >
                    <div className="flex items-center justify-between px-4 py-3 bg-terminal-bg border-b border-terminal-border">
                        <div className="flex items-center space-x-2">
                            <div className="flex space-x-2">
                                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                                <div className="w-3 h-3 rounded-full bg-neon-green"></div>
                            </div>
                            <span className="font-mono text-sm text-terminal-dim ml-4">
                                BugSenseAI Terminal
                            </span>
                        </div>
                        <div className="flex items-center space-x-2">
                            <IconTerminal className="w-4 h-4 text-neon-green" />
                            <span className="font-mono text-xs text-terminal-dim">
                                Empty State
                            </span>
                        </div>
                    </div>

                    <div className="p-8 text-center">
                        <motion.div
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.4 }}
                            className="mb-6 flex justify-center"
                        >
                            <motion.div
                                animate={{
                                    y: [0, -10, 0],
                                    scale: [1, 1.05, 1]
                                }}
                                transition={{
                                    duration: 3,
                                    repeat: Infinity,
                                    ease: "easeInOut"
                                }}
                                className="flex items-center justify-center w-24 h-24 rounded-full border-2 border-neon-green/30 bg-neon-green/5"
                            >
                                {getIcon()}
                            </motion.div>
                        </motion.div>

                        <motion.h2
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.6 }}
                            className="text-2xl md:text-3xl font-mono font-bold text-neon-green mb-4"
                        >
                            {title}
                        </motion.h2>

                        <motion.p
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.8 }}
                            className="text-terminal-dim font-mono text-sm md:text-base leading-relaxed mb-8 max-w-sm mx-auto"
                        >
                            {subtitle}
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 1 }}
                            className="mb-6 p-3 bg-terminal-bg rounded-lg border border-terminal-border/50"
                        >
                            <div className="font-mono text-xs text-terminal-dim text-left">
                                <span className="text-neon-green">&gt;_</span> Status: No active connections
                            </div>
                            <div className="font-mono text-xs text-terminal-dim text-left mt-1">
                                <span className="text-blue-400">[INFO]</span> Waiting for data...
                            </div>
                        </motion.div>

                        {showButton && (
                            <motion.button
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 1.2 }}
                                whileHover={{
                                    scale: 1.05,
                                    boxShadow: '0 0 30px rgba(0, 255, 136, 0.5)'
                                }}
                                whileTap={{ scale: 0.95 }}
                                onClick={handleRefresh}
                                className="flex items-center space-x-2 px-6 py-3 bg-neon-green text-terminal-bg font-mono font-semibold rounded-lg hover:bg-neon-teal transition-all duration-300 mx-auto"
                            >
                                <IconRefresh className="w-4 h-4" />
                                <span>{buttonText}</span>
                            </motion.button>
                        )}

                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 1.4 }}
                            className="flex justify-center mt-6 space-x-2"
                        >
                            {[0, 1, 2].map((index) => (
                                <motion.div
                                    key={index}
                                    animate={{
                                        scale: [1, 1.5, 1],
                                        opacity: [0.3, 1, 0.3]
                                    }}
                                    transition={{
                                        duration: 1.5,
                                        repeat: Infinity,
                                        delay: index * 0.2,
                                        ease: "easeInOut"
                                    }}
                                    className="w-2 h-2 rounded-full bg-neon-green/50"
                                />
                            ))}
                        </motion.div>
                    </div>

                    <div className="px-4 py-2 bg-terminal-bg border-t border-terminal-border">
                        <div className="flex items-center justify-between">
                            <span className="font-mono text-xs text-terminal-dim">
                                System Status: Idle
                            </span>
                            <div className="flex items-center space-x-2">
                                <motion.div
                                    animate={{ scale: [1, 1.2, 1] }}
                                    transition={{
                                        duration: 2,
                                        repeat: Infinity,
                                        ease: "easeInOut"
                                    }}
                                    className="w-2 h-2 rounded-full bg-yellow-400"
                                />
                                <span className="font-mono text-xs text-yellow-400">
                                    Waiting
                                </span>
                            </div>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.6 }}
                    className="mt-6 text-center"
                >
                    <div className="font-mono text-xs text-terminal-dim/50">
                        <div>┌─────────────────────┐</div>
                        <div>│   No Data Found     │</div>
                        <div>└─────────────────────┘</div>
                    </div>
                </motion.div>
            </div>
        </motion.div>
    );
};

export default EmptyState