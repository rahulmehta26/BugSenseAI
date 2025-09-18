import { IconCopy, IconTerminal } from "@tabler/icons-react";
import { motion } from "motion/react";

const Terminal = () => {
    return (
        <section className="py-20 px-4">
            <div className="max-w-4xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6 }}
                    className="border border-terminal-border rounded-lg p-6 bg-terminal-panel"
                >
                    <div className="flex items-center justify-between mb-4">

                        <div className="flex items-center" >

                            <IconTerminal className="w-5 h-5 text-neon-green mr-2" />
                            <span className="font-mono text-terminal-dim">terminal</span>

                        </div>

                        <div
                            className=" w-8 h-8 cursor-copy rounded-full flex justify-center items-center bg-terminal-border p-2 "
                        >

                            <IconCopy className=" text-terminal-dim size-4 " />

                        </div>

                    </div>
                    <div className="font-mono text-sm space-y-2">
                        <motion.div
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            transition={{ delay: 0.5, duration: 0.5 }}
                            className="text-neon-green"
                        >
                            &gt;_ Analyzing repo...
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            transition={{ delay: 1.5, duration: 0.5 }}
                            className="text-blue-400"
                        >
                            [INFO] 12 issues found
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            transition={{ delay: 2.5, duration: 0.5 }}
                            className="text-yellow-400"
                        >
                            [AI] Suggesting fixes...
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            transition={{ delay: 3.5, duration: 0.5 }}
                            className="text-neon-green"
                        >
                            [DONE] Report ready!
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}

export default Terminal