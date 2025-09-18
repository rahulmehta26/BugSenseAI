import { motion } from "motion/react";
import { navigationLinks } from "../../content/header";
import { useNavigate } from "react-router-dom";
import type React from "react";

interface NavbarProps {
    isActivePath: (path: string) => boolean;
}

const Navbar: React.FC<NavbarProps> = ({ isActivePath }) => {

    const navigate = useNavigate();

    return (
        <nav className="hidden md:flex items-center space-x-8">
            {navigationLinks.map((link, index) => (
                <motion.button
                    key={link.name}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.05, textShadow: '0 0 8px rgba(0, 255, 136, 0.8)' }}
                    onClick={() => navigate(link.path)}
                    className={`flex items-center cursor-pointer space-x-2 px-3 py-2 font-mono text-sm transition-all duration-300 relative ${isActivePath(link.path)
                        ? 'text-neon-green shadow-neon'
                        : 'text-terminal-dim hover:text-neon-green'
                        }`}
                >
                    <link.icon className="w-4 h-4" />
                    <span>{link.name}</span>
                    {isActivePath(link.path) && (
                        <motion.div
                            layoutId="activeTab"
                            className="absolute bottom-0 left-0 right-0 h-0.5 bg-neon-green shadow-neon"
                        />
                    )}
                </motion.button>
            ))}
        </nav>
    )
}

export default Navbar