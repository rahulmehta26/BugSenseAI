import { motion } from "motion/react";
import type React from "react";
import { twMerge } from "tailwind-merge";

interface GlowButtonProps {
    onClick: (text: string) => void;
    title: string;
    className?: string;
    leftIcon?: React.ReactNode;
    rightIcon?: React.ReactNode;

}

const GlowButton: React.FC<GlowButtonProps> = ({ onClick, title, className, leftIcon, rightIcon }) => {

    const handleOnClick = (e: React.MouseEvent<HTMLButtonElement>) => {

        e.preventDefault();

        onClick(title);
    }

    return (
        <motion.button
            whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(0, 255, 136, 0.3)' }}
            whileTap={{ scale: 0.95 }}
            onClick={handleOnClick}
            className={twMerge("px-8 flex items-center justify-center gap-x-2 py-3 cursor-pointer bg-neon-green text-terminal-bg font-mono font-semibold rounded-lg hover:bg-neon-teal transition-all duration-200", className)}
        >
            {leftIcon}
            {title}
            {rightIcon}

        </motion.button>
    )
}

export default GlowButton