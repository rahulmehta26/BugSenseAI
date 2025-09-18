import { useState } from "react";
import { motion } from "motion/react";
import { IconCalendar, IconChevronDown, IconFilter, IconSearch, IconUser } from "@tabler/icons-react";
import { getPriorityColor, getStatusColor, getSummaryData } from "../../content/dashboard";
import RealTimeLogs from "./RealTimeLogs";
import Suggestion from "./Suggestion";
import { useNavigate } from "react-router-dom";
import { useIssueStore } from "../../store";

const Dashboard = () => {

    const navigate = useNavigate();

    const { issues, selectIssue } = useIssueStore();

    const [activeTab, setActiveTab] = useState('all');
    const [searchTerm, setSearchTerm] = useState('');

    return (
        <section className="min-h-screen bg-terminal-bg">
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="bg-terminal-panel border-b border-terminal-border px-6 py-4"
            >
                <div className="flex flex-wrap md:flex-nowrap space-y-4 md:space-y-0 items-center justify-between">
                    <div className="flex items-center space-x-4">
                        <h1 className="text-2xl font-mono font-bold text-neon-green">Dashboard</h1>
                    </div>
                    <div className="flex items-center space-x-4 text-terminal-dim">
                        <IconCalendar className="w-5 h-5" />
                        <span className="font-mono">{new Date().toLocaleDateString()}</span>
                        <IconUser className="w-5 h-5" />
                        <span className="font-mono">Developer</span>
                    </div>
                </div>
            </motion.div>

            <div className="flex flex-col lg:flex-row min-h-screen">

                <RealTimeLogs />

                <div className="flex-1 px-2 py-6">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
                    >
                        {getSummaryData(issues)?.map((item, index) => (
                            <motion.div
                                key={index}
                                whileHover={{ scale: 1.02, boxShadow: '0 0 20px rgba(0, 255, 136, 0.2)' }}
                                className="border border-terminal-border rounded-lg bg-terminal-panel p-4 hover:border-neon-green/50 transition-all duration-300"
                            >
                                <div className="flex items-center justify-between mb-2">
                                    <item.icon className={`w-6 h-6 ${item.color}`} />
                                    <motion.span
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        transition={{ delay: 0.5 + index * 0.1, type: 'spring' }}
                                        className="text-2xl font-mono font-bold text-terminal-text"
                                    >
                                        {item.value}
                                    </motion.span>
                                </div>
                                <h4 className="font-mono text-sm text-terminal-dim">{item.title}</h4>
                            </motion.div>
                        ))}
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className="mb-6"
                    >
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-x-3 space-y-4 sm:space-y-0 mb-4">

                            <div className="flex items-center flex-wrap space-y-4 md:space-y-0 md:flex-nowrap space-x-1">
                                {['all', 'high-priority', 'assigned', 'resolved'].map((tab) => (
                                    <button
                                        key={tab}
                                        onClick={() => setActiveTab(tab)}
                                        className={`px-4 h-fit py-2 font-mono text-sm rounded-lg cursor-pointer transition-all duration-300 ${activeTab === tab
                                            ? 'bg-neon-green  text-terminal-bg shadow-[var(--box-shadow-neon)]'
                                            : 'text-terminal-dim hover:text-neon-green hover:bg-terminal-border/20'
                                            }`}
                                    >
                                        {tab.replace('-', ' ').toUpperCase()}
                                    </button>
                                ))}
                            </div>
                            <div className="flex flex-wrap md:flex-nowrap gap-4 space-x-2">
                                <div className="relative">
                                    <IconSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-terminal-dim" />
                                    <input
                                        type="text"
                                        placeholder="Search issues..."
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                        className="pl-10 pr-4 py-2 bg-terminal-panel border border-terminal-border rounded-lg text-terminal-text font-mono text-sm focus:outline-none focus:border-neon-green transition-colors"
                                    />
                                </div>
                                <button className="flex items-center hover:shadow-[var(--box-shadow-neon)] cursor-pointer space-x-1 px-4 py-2 bg-terminal-panel border border-terminal-border rounded-lg text-terminal-dim hover:text-neon-green hover:border-neon-green transition-all duration-300">
                                    <IconFilter className="w-4 h-4" />
                                    <span className="font-mono text-sm">Filter</span>
                                    <IconChevronDown className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.5 }}
                        className="border border-terminal-border rounded-lg bg-terminal-panel overflow-hidden"
                    >
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead className="bg-terminal-bg border-b border-terminal-border">
                                    <tr>
                                        <th className="px-4 py-3 text-left font-mono text-sm text-neon-green">Issue Title</th>
                                        <th className="px-4 py-3 text-left font-mono text-sm text-neon-green">Status</th>
                                        <th className="px-4 py-3 text-left font-mono text-sm text-neon-green">Priority</th>
                                        <th className="px-4 py-3 text-left font-mono text-sm text-neon-green">Assignee</th>
                                        <th className="px-4 py-3 text-left font-mono text-sm text-neon-green">Date</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {issues?.map((issue, index) => (
                                        <motion.tr
                                            key={issue.id}
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: 0.6 + index * 0.1 }}
                                            onClick={() => { selectIssue(issue); navigate(`/issue/${issue?.id}`) }}
                                            className="border-b border-terminal-border cursor-pointer hover:bg-terminal-bg/50 transition-colors"
                                        >
                                            <td className="px-4 py-3 text-terminal-text w-[40%] font-mono text-sm">{issue.title}</td>
                                            <td className="px-3 py-3">
                                                <span className={`px-2 py-1 rounded-full text-xs font-mono ${getStatusColor(issue.status)}`}>
                                                    {issue.status}
                                                </span>
                                            </td>
                                            <td className={`px-4 py-3 font-mono text-sm ${getPriorityColor(issue.priority)}`}>
                                                {issue.priority}
                                            </td>
                                            <td className="px-4 py-3 text-terminal-text font-mono text-sm">{issue.assignee}</td>
                                            <td className="px-4 py-3 text-terminal-dim font-mono text-sm">{issue.date}</td>
                                        </motion.tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </motion.div>
                </div>

                <Suggestion />
            </div>
        </section>
    )
}

export default Dashboard