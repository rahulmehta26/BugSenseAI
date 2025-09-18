import { motion } from "motion/react";
import type React from "react";

interface BlinkingEffectProps {

    title: string;
    className?: string
}

const BlinkingEffect: React.FC<BlinkingEffectProps> = ({ title, className }) => {
    return (
        <motion.span
            animate={{
                opacity: [1, 0, 1],
            }}
            transition={{
                duration: 0.8,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
            }}
            className={className}
        >{title}</motion.span>
    )
}

export default BlinkingEffect