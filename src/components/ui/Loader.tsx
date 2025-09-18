import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { IconTerminal } from '@tabler/icons-react';
import { getTypeColor, loadingSteps } from '../../content/loading';
import BlinkingEffect from '../../animations/BlinkingEffect';

interface LoadingProps {
    onComplete?: () => void;
    duration?: number;
}

const Loader: React.FC<LoadingProps> = ({ onComplete, duration = 4000 }) => {
    const [currentStep, setCurrentStep] = useState(0);
    const [isComplete, setIsComplete] = useState(false);

    useEffect(() => {
        const timers = loadingSteps.map((step, index) =>
            setTimeout(() => {
                setCurrentStep(index + 1);
            }, step.delay)
        );

        const completeTimer = setTimeout(() => {
            setIsComplete(true);
            setTimeout(() => {
                onComplete?.();
            }, 500);
        }, duration);

        return () => {
            timers.forEach(clearTimeout);
            clearTimeout(completeTimer);
        };
    }, [duration, onComplete]);

    const getProgressPercentage = () => {
        return Math.min((currentStep / loadingSteps.length) * 100, 100);
    };

    return (
        <AnimatePresence>
            {!isComplete && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="fixed inset-0 z-50 bg-terminal-bg flex items-center justify-center"
                >
                    <div className="absolute inset-0 opacity-5">
                        <div className="absolute inset-0" style={{
                            backgroundImage: `
                linear-gradient(rgba(0, 255, 136, 0.1) 1px, transparent 1px),
                linear-gradient(90deg, rgba(0, 255, 136, 0.1) 1px, transparent 1px)
              `,
                            backgroundSize: '50px 50px'
                        }} />
                    </div>

                    <div className="relative max-w-2xl w-full mx-4">
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ duration: 0.6, ease: "easeOut" }}
                            className="border border-terminal-border rounded-lg bg-terminal-panel shadow-neon-lg overflow-hidden"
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
                                        v2.1.0
                                    </span>
                                </div>
                            </div>

                            <div className="p-6 min-h-[300px]">
                                <motion.div
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.6 }}
                                    className="mb-8 text-center"
                                >
                                    <h1 className="text-3xl md:text-4xl font-mono font-bold text-neon-green mb-2">
                                        BugSenseAI
                                        <BlinkingEffect title='_' />
                                    </h1>
                                    <p className="text-terminal-dim font-mono text-sm">
                                        AI-Powered Bug Detection & Analysis
                                    </p>
                                </motion.div>

                                <div className="space-y-3 mb-6">
                                    {loadingSteps.map((step, index) => (
                                        <motion.div
                                            key={index}
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{
                                                opacity: currentStep > index ? 1 : 0,
                                                x: currentStep > index ? 0 : -20
                                            }}
                                            transition={{
                                                duration: 0.4,
                                                delay: 0.1,
                                                ease: "easeOut"
                                            }}
                                            className="flex items-center space-x-3"
                                        >
                                            <motion.div
                                                initial={{ scale: 0 }}
                                                animate={{ scale: currentStep > index ? 1 : 0 }}
                                                transition={{
                                                    duration: 0.3,
                                                    delay: 0.2,
                                                    type: "spring",
                                                    stiffness: 200
                                                }}
                                            >
                                                <step.icon className={`w-4 h-4 ${getTypeColor(step.type)}`} />
                                            </motion.div>
                                            <span className={`font-mono text-sm ${getTypeColor(step.type)}`}>
                                                {step.text}
                                            </span>
                                            {currentStep === index + 1 && (
                                                <motion.span
                                                    animate={{ opacity: [1, 0, 1] }}
                                                    transition={{
                                                        duration: 0.8,
                                                        repeat: Infinity,
                                                        ease: "easeInOut"
                                                    }}
                                                    className="text-neon-green font-mono text-sm"
                                                >
                                                    |
                                                </motion.span>
                                            )}
                                        </motion.div>
                                    ))}
                                </div>

                                <div className="mb-4">
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="font-mono text-xs text-terminal-dim">
                                            Progress
                                        </span>
                                        <span className="font-mono text-xs text-neon-green">
                                            {Math.round(getProgressPercentage())}%
                                        </span>
                                    </div>
                                    <div className="w-full bg-terminal-bg rounded-full h-2 border border-terminal-border overflow-hidden">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: `${getProgressPercentage()}%` }}
                                            transition={{ duration: 0.5, ease: "easeOut" }}
                                            className="h-full bg-gradient-to-r from-neon-green to-neon-teal shadow-neon"
                                        />
                                    </div>
                                </div>

                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 1 }}
                                    className="flex items-center justify-center space-x-2 text-terminal-dim"
                                >
                                    <motion.div
                                        animate={{ rotate: 360 }}
                                        transition={{
                                            duration: 2,
                                            repeat: Infinity,
                                            ease: "linear"
                                        }}
                                        className="w-4 h-4 border-2 border-neon-green border-t-transparent rounded-full"
                                    />
                                    <span className="font-mono text-xs">
                                        {currentStep < loadingSteps.length ? 'Loading...' : 'Almost ready...'}
                                    </span>
                                </motion.div>
                            </div>

                            <div className="px-4 py-2 bg-terminal-bg border-t border-terminal-border">
                                <div className="flex items-center justify-between">
                                    <span className="font-mono text-xs text-terminal-dim">
                                        System Status: Online
                                    </span>
                                    <div className="flex items-center space-x-2">
                                        <motion.div
                                            animate={{ scale: [1, 1.2, 1] }}
                                            transition={{
                                                duration: 1.5,
                                                repeat: Infinity,
                                                ease: "easeInOut"
                                            }}
                                            className="w-2 h-2 rounded-full bg-neon-green"
                                        />
                                        <span className="font-mono text-xs text-neon-green">
                                            {currentStep !== 100 ? "Connecting" : "Connected"}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.5 }}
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
                                    className="w-2 h-2 rounded-full bg-neon-green"
                                />
                            ))}
                        </motion.div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};
export default Loader