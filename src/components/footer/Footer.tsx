import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { IconBrandGithub, IconBrandLinkedin, IconExternalLink, IconMail } from '@tabler/icons-react';
import BlinkingEffect from '../../animations/BlinkingEffect';
import BugSenseAi from "../../assets/bugsenseai-logo.svg";

const Footer = () => {
    const navigate = useNavigate();

    const socialLinks = [
        { name: 'GitHub', icon: IconBrandGithub, url: 'https://github.com/bugsenseai' },
        { name: 'LinkedIn', icon: IconBrandLinkedin, url: 'https://linkedin.com/company/bugsenseai' }
    ];

    return (
        <motion.footer
            initial={{ opacity: 0.5, }}
            whileInView={{ opacity: 1, }}
            transition={{ duration: 0.2 }}
            className="bg-terminal-bg border-t border-terminal-border mt-auto"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="col-span-1 space-y-4 "
                    >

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
                        <p className="text-terminal-dim font-mono text-sm leading-relaxed mb-4">
                            AI-powered bug tracking and insights platform for modern development teams.
                            Detect, analyze, and fix issues faster with intelligent automation.
                        </p>
                        <div className="flex items-center space-x-4">
                            <motion.a
                                href="mailto:support@bugsenseai.com"
                                whileHover={{ scale: 1.05, textShadow: '0 0 8px rgba(0, 255, 136, 0.8)' }}
                                className="flex items-center space-x-2 text-terminal-dim hover:text-neon-green transition-colors font-mono text-sm"
                            >
                                <IconMail className="w-4 h-4" />
                                <span>rahulmehta06.26@gmail.com</span>
                            </motion.a>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="col-span-1"
                    >
                        <h4 className="text-lg font-mono font-semibold text-neon-green mb-4">
                            Quick Links
                        </h4>
                        <div className="space-y-3">
                            <motion.button
                                initial={{ opacity: 0, x: -10 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.7 }}
                                whileHover={{
                                    scale: 1.05,
                                    x: 5,
                                    textShadow: '0 0 8px rgba(0, 255, 136, 0.6)'
                                }}
                                className="flex items-center space-x-2 text-terminal-dim hover:text-neon-green transition-all duration-300 font-mono text-sm"
                            >
                                <IconExternalLink className="w-4 h-4" />
                                <span>About</span>
                            </motion.button>
                            <motion.button
                                initial={{ opacity: 0, x: -10 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.8 }}
                                whileHover={{
                                    scale: 1.05,
                                    x: 5,
                                    textShadow: '0 0 8px rgba(0, 255, 136, 0.6)'
                                }}
                                className="flex items-center space-x-2 text-terminal-dim hover:text-neon-green transition-all duration-300 font-mono text-sm"
                            >
                                <IconMail className="w-4 h-4" />
                                <span>Contact</span>
                            </motion.button>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="col-span-1"
                    >
                        <h4 className="text-lg font-mono font-semibold text-neon-green mb-4">
                            Connect
                        </h4>
                        <div className="space-y-3">
                            {socialLinks.map((social, index) => (
                                <motion.a
                                    key={social.name}
                                    href={social.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    initial={{ opacity: 0, x: -10 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.4 + index * 0.1 }}
                                    whileHover={{
                                        scale: 1.05,
                                        x: 5,
                                        textShadow: '0 0 8px rgba(0, 255, 136, 0.6)'
                                    }}
                                    className="flex items-center space-x-2 text-terminal-dim hover:text-neon-green transition-all duration-300 font-mono text-sm"
                                >
                                    <social.icon className="w-4 h-4" />
                                    <span>{social.name}</span>
                                    <IconExternalLink className="w-3 h-3" />
                                </motion.a>
                            ))}
                        </div>

                        {/* Easter Egg */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            transition={{ delay: 1 }}
                            className="mt-6 p-3 bg-terminal-panel border border-terminal-border/50 rounded-lg"
                        >
                            <div className="font-mono text-xs text-terminal-dim">
                                <span className="text-neon-green">{`>`}</span> Run "help" for more commands
                            </div>
                        </motion.div>
                    </motion.div>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.5 }}
                    className="mt-12 pt-8 border-t border-terminal-border"
                >
                    <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
                        <div className="font-mono text-sm text-terminal-dim">
                            © 2025 BugSenseAI. All rights reserved.
                        </div>
                        <div className="flex items-center space-x-6">
                            <motion.button
                                whileHover={{
                                    scale: 1.05,
                                    textShadow: '0 0 8px rgba(0, 255, 136, 0.6)'
                                }}
                                className="font-mono text-sm text-terminal-dim hover:text-neon-green transition-all duration-300"
                            >
                                Privacy Policy
                            </motion.button>
                            <motion.button
                                whileHover={{
                                    scale: 1.05,
                                    textShadow: '0 0 8px rgba(0, 255, 136, 0.6)'
                                }}
                                className="font-mono text-sm text-terminal-dim hover:text-neon-green transition-all duration-300"
                            >
                                Terms of Service
                            </motion.button>
                        </div>
                    </div>
                </motion.div>
            </div>
        </motion.footer>
    );
};

export default Footer;