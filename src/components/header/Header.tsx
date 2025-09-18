import React, { useState, } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation, useNavigate } from 'react-router-dom';
import { IconBell, IconBrandGithub, IconMail, IconMenu, IconSearch, IconSettings, IconUser, IconX } from '@tabler/icons-react';
import Navbar from './Navbar';
import { navigationLinks } from '../../content/header';
import BlinkingEffect from '../../animations/BlinkingEffect';
import BugSenseAi from "../../assets/bugsenseai-logo.svg"
import GlowButton from '../ui/glowButton';


const Header = () => {

    const navigate = useNavigate();
    const location = useLocation();

    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [showUserDropdown, setShowUserDropdown] = useState(false);

    const isActivePath = (path: string) => {
        if (path === '/' && location.pathname === '/') return true;
        if (path !== '/' && location.pathname.startsWith(path)) return true;
        return false;
    };

    const activePath = (path: string) => location.pathname === path;

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (searchTerm.trim()) {
            navigate(`/dashboard?search=${encodeURIComponent(searchTerm)}`);
        }
    };

    const handleGitHubLogin = () => {
    };

    return (
        <>
            <motion.header
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="sticky top-0 z-50 bg-terminal-bg/95 backdrop-blur-sm border-b border-terminal-border"
            >
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">

                        <motion.div
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => navigate('/')}
                            className="flex items-center gap-x-1 cursor-pointer"
                        >

                            <img
                                src={BugSenseAi}
                                alt='bugSenseAi_isllustration'
                                className=' h-auto w-8 '
                            />

                            <h1 className="text-xl md:text-2xl font-mono font-bold text-neon-green">
                                BugSenseAI
                                <BlinkingEffect title='_' className=" ml-1" />

                            </h1>
                        </motion.div>

                        <Navbar isActivePath={isActivePath} />

                        {
                            !activePath("/") && (

                                <motion.div
                                    initial={{
                                        opacity: 0,
                                        y: -10
                                    }}

                                    animate={{
                                        opacity: 1,
                                        y: 0,
                                    }}
                                    transition={{
                                        ease: "easeInOut",
                                        duration: 0.2
                                    }}
                                    className="hidden lg:flex items-center">
                                    <form onSubmit={handleSearch} className="relative">
                                        <div className="flex items-center">
                                            <span className="text-neon-green font-mono text-sm mr-2">{`>`}</span>
                                            <input
                                                type="text"
                                                value={searchTerm}
                                                onChange={(e) => setSearchTerm(e.target.value)}
                                                placeholder="Search issues..."
                                                className="bg-terminal-panel border border-terminal-border rounded-lg px-3 py-1 text-terminal-text font-mono text-sm focus:outline-none focus:border-neon-green transition-colors w-48"
                                            />
                                            <button
                                                type="submit"
                                                className="ml-2 p-1 text-terminal-dim hover:text-neon-green transition-colors"
                                            >
                                                <IconSearch className="w-5 h-5 cursor-pointer " />
                                            </button>
                                        </div>
                                    </form>
                                </motion.div>
                            )
                        }


                        {/* <div className="flex items-center space-x-4">

                            <motion.button
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                className="relative hidden md:flex p-2 text-terminal-dim cursor-pointer hover:text-neon-green transition-colors"
                            >
                                <IconBell className="w-5 h-5 " />
                                <motion.span
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full text-xs flex items-center justify-center"
                                >
                                    <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></span>
                                </motion.span>
                            </motion.button>


                            <div className="relative">
                                <motion.button
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.9 }}
                                    onClick={() => setShowUserDropdown(!showUserDropdown)}
                                    className="p-2 text-terminal-dim hover:text-neon-green transition-colors"
                                >
                                    <IconUser className="w-5 h-5 cursor-pointer " />
                                </motion.button>

                                <AnimatePresence>
                                    {showUserDropdown && (
                                        <motion.div
                                            initial={{ opacity: 0, y: -10, scale: 0.95 }}
                                            animate={{ opacity: 1, y: 0, scale: 1 }}
                                            exit={{ opacity: 0, y: -10, scale: 0.95 }}
                                            className="absolute right-0 mt-[0.85rem] w-48 bg-terminal-panel border border-terminal-border rounded-lg shadow-terminal overflow-hidden"
                                        >
                                            <div className="p-3 border-b border-terminal-border">
                                                <div className="font-mono text-sm text-neon-green">Developer</div>
                                                <div className="font-mono text-xs text-terminal-dim">dev@bugsenseai.com</div>
                                            </div>
                                            <div className="py-1">
                                                <button className="w-full px-3 py-2 cursor-pointer text-left font-mono text-sm text-terminal-text hover:bg-terminal-bg hover:text-neon-green transition-colors flex items-center space-x-2">
                                                    <IconSettings className="w-4 h-4" />
                                                    <span>Settings</span>
                                                </button>
                                                <button className="w-full px-3 py-2 cursor-pointer text-left font-mono text-sm text-terminal-text hover:bg-terminal-bg hover:text-neon-green transition-colors flex items-center space-x-2">
                                                    <IconMail className="w-4 h-4" />
                                                    <span>Support</span>
                                                </button>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>

                            <motion.button
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                                className="md:hidden p-2 text-terminal-dim hover:text-neon-green transition-colors"
                            >
                                {isMobileMenuOpen ? <IconX className="w-5 h-5" /> : <IconMenu className="w-5 h-5" />}
                            </motion.button>
                        </div> */}

                        <GlowButton onClick={handleGitHubLogin} leftIcon={<IconBrandGithub className=' size-5 ' />} title='Github' className=' py-1 font-mono font-medium ' />

                    </div>
                </div>

                {/* <AnimatePresence>
                    {isMobileMenuOpen && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="md:hidden bg-terminal-panel border-t border-terminal-border"
                        >
                            <div className="px-4 py-4 space-y-3">

                                <form onSubmit={handleSearch} className="flex items-center mb-4">
                                    <span className="text-neon-green font-mono text-sm mr-2">{`>`}</span>
                                    <input
                                        type="text"
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                        placeholder="Search issues..."
                                        className="flex-1 bg-terminal-bg border border-terminal-border rounded-lg px-3 py-2 text-terminal-text font-mono text-sm focus:outline-none focus:border-neon-green transition-colors"
                                    />
                                    <button
                                        type="submit"
                                        className="ml-2 p-2 text-terminal-dim hover:text-neon-green transition-colors"
                                    >
                                        <IconSearch className="w-4 h-4" />
                                    </button>
                                </form>

                                {navigationLinks.map((link, index) => (
                                    <motion.button
                                        key={link.name}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: index * 0.1 }}
                                        onClick={() => {
                                            navigate(link.path);
                                            setIsMobileMenuOpen(false);
                                        }}
                                        className={`w-full flex items-center space-x-3 px-3 py-2 font-mono text-sm transition-all duration-300 rounded-lg ${isActivePath(link.path)
                                            ? 'text-neon-green bg-neon-green/10 border border-neon-green/30'
                                            : 'text-terminal-dim hover:text-neon-green hover:bg-terminal-bg'
                                            }`}
                                    >
                                        <link.icon className="w-5 h-5" />
                                        <span>{link.name}</span>
                                    </motion.button>
                                ))}

                                <motion.button
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.9 }}
                                    className={`w-full flex items-center gap-x-3 px-3 py-2 font-mono text-sm transition-all duration-300 rounded-lg ${isActivePath("/notification")
                                        ? 'text-neon-green bg-neon-green/10 border border-neon-green/30'
                                        : 'text-terminal-dim hover:text-neon-green hover:bg-terminal-bg'
                                        }`}
                                >

                                    <div className=' relative ' >

                                        <IconBell className="w-5 h-5 " />
                                        <motion.span
                                            initial={{ scale: 0 }}
                                            animate={{ scale: 1 }}
                                            className="absolute -top-2 -right-2 w-3 h-3 bg-red-500 rounded-full text-xs flex items-center justify-center"
                                        >
                                            <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></span>
                                        </motion.span>

                                    </div>

                                    Notification

                                </motion.button>

                            </div>

                        </motion.div>
                    )}
                </AnimatePresence> */}
            </motion.header>

            {/* {(showUserDropdown || isMobileMenuOpen) && (
                <div
                    className="fixed inset-0 z-40"
                    onClick={() => {
                        setShowUserDropdown(false);
                        setIsMobileMenuOpen(false);
                    }}
                />
            )} */}
        </>
    )
}

export default Header