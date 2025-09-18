import { IconArrowLeft, IconBug, IconCalendar, IconChevronDown, IconCircleCheck, IconCopy, IconMessage, IconSend, IconTag, IconUser, IconUserPlus } from "@tabler/icons-react";
import { motion } from "motion/react";
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import GlowButton from "../../components/ui/glowButton";
import { useIssueStore } from "../../store";

const IssueDetails = () => {

    const navigate = useNavigate();
    const { id } = useParams();

    const { selectIssue } = useIssueStore();
    const [newComment, setNewComment] = useState('');
    const [status, setStatus] = useState('open');
    const [showStatusDropdown, setShowStatusDropdown] = useState(false);

    const issue = {
        id: id || '1234',
        title: 'Null pointer exception in user authentication',
        description: `The application crashes when users attempt to log in with empty credentials. This occurs specifically in the authentication middleware when processing login requests.

**Steps to reproduce:**
1. Navigate to login page
2. Leave username/password fields empty
3. Click "Login" button
4. Application throws NullPointerException

**Expected behavior:**
Should display validation error message instead of crashing.

**Code snippet:**
\`\`\`javascript
function validateLogin(credentials) {
  if (credentials.username.length > 0) { // Error: credentials might be null
    return true;
  }
  return false;
}
\`\`\``,
        status: 'open',
        priority: 'high',
        createdBy: 'John Doe',
        createdEmail: 'john.doe@company.com',
        createdDate: '2025-01-18',
        lastUpdated: '2025-01-20',
        tags: ['UI', 'Backend', 'Critical', 'Authentication']
    };

    const comments = [
        {
            id: 1,
            author: 'Jane Smith',
            timestamp: '2025-01-19 10:30:00',
            content: 'I can reproduce this issue. It seems to be related to the middleware not handling null values properly.'
        },
        {
            id: 2,
            author: 'Mike Johnson',
            timestamp: '2025-01-19 14:15:00',
            content: 'Working on a fix. Will add proper null checks and validation before processing credentials.'
        },
        {
            id: 3,
            author: 'AI Assistant',
            timestamp: '2025-01-20 09:00:00',
            content: 'Suggested fix: Add defensive programming patterns and input validation at the entry point.'
        }
    ];

    const activityTimeline = [
        { type: 'created', user: 'John Doe', timestamp: '2025-01-18 16:45:00', description: 'Issue created' },
        { type: 'assigned', user: 'Mike Johnson', timestamp: '2025-01-19 09:00:00', description: 'Assigned to Mike Johnson' },
        { type: 'comment', user: 'Jane Smith', timestamp: '2025-01-19 10:30:00', description: 'Added comment' },
        { type: 'status', user: 'Mike Johnson', timestamp: '2025-01-19 14:00:00', description: 'Status changed to In Progress' }
    ];

    const aiAnalysis = [
        { time: '09:15:32', type: 'AI', message: 'Analyzing issue patterns...' },
        { time: '09:15:35', type: 'INFO', message: 'Possible cause: Missing null check at line 45' },
        { time: '09:15:38', type: 'SUGGESTION', message: 'Add error boundary in authentication middleware' },
        { time: '09:15:42', type: 'SUGGESTION', message: 'Implement input validation before processing' },
        { time: '09:15:45', type: 'DONE', message: 'Suggested fix ready for review' }
    ];

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'open': return 'text-red-400 bg-red-400/10 border-red-400/30';
            case 'in-progress': return 'text-yellow-400 bg-yellow-400/10 border-yellow-400/30';
            case 'resolved': return 'text-neon-green bg-neon-green/10 border-neon-green/30';
            default: return 'text-terminal-dim bg-terminal-dim/10 border-terminal-dim/30';
        }
    };

    const getPriorityColor = (priority: string) => {
        switch (priority) {
            case 'high': return 'text-red-400 bg-red-400/10 border-red-400/30';
            case 'medium': return 'text-yellow-400 bg-yellow-400/10 border-yellow-400/30';
            case 'low': return 'text-neon-green bg-neon-green/10 border-neon-green/30';
            default: return 'text-terminal-dim bg-terminal-dim/10 border-terminal-dim/30';
        }
    };

    const handleAddComment = () => {
        if (newComment.trim()) {

            setNewComment('Logic will be applied here');
        }
    };

    const copyToClipboard = (text: string) => {
        navigator.clipboard.writeText(text);
    };

    return (
        <section className="min-h-screen bg-terminal-bg text-terminal-text">
            <motion.header
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="bg-terminal-panel border-b border-terminal-border px-6 py-4"
            >
                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => navigate('/dashboard')}
                            className="flex items-center space-x-2 text-neon-green hover:text-neon-teal transition-colors font-mono"
                        >
                            <IconArrowLeft className="w-5 h-5" />
                            <span> Back to Dashboard</span>
                        </motion.button>
                    </div>
                    <div className="flex items-center space-x-4">
                        <span className="font-mono text-terminal-dim">Issue #{issue.id}</span>
                    </div>
                </div>
            </motion.header>

            <div className="max-w-7xl mx-auto p-6">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2 space-y-6">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            className="border border-terminal-border rounded-lg bg-terminal-panel p-6"
                        >
                            <div className="flex items-start justify-between mb-4">
                                <h1 className="text-2xl md:text-3xl font-mono font-bold text-neon-green mb-4">
                                    {issue.title}
                                </h1>
                                <IconBug className="w-8 h-8 text-neon-green" />
                            </div>
                            <div className="flex flex-wrap items-center gap-3">
                                <span className={`px-3 py-1 rounded-full text-sm font-mono border ${getStatusColor(issue.status)}`}>
                                    {issue.status.toUpperCase()}
                                </span>
                                <span className={`px-3 py-1 rounded-full text-sm font-mono border ${getPriorityColor(issue.priority)}`}>
                                    {issue.priority.toUpperCase()} PRIORITY
                                </span>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.1 }}
                            className="border border-terminal-border rounded-lg bg-terminal-panel p-6"
                        >
                            <h3 className="text-lg font-mono font-semibold text-neon-green mb-4">Description</h3>
                            <div className="prose prose-invert max-w-none">
                                <div className="whitespace-pre-wrap text-terminal-text leading-relaxed font-mono text-sm">
                                    {issue.description}
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="border border-terminal-border rounded-lg bg-terminal-panel p-6"
                        >
                            <h3 className="text-lg font-mono font-semibold text-neon-green mb-4">AI Analysis & Suggestions</h3>
                            <div className="bg-terminal-bg rounded-lg p-4 border border-terminal-border/50">
                                <div className="space-y-2 font-mono text-sm">
                                    {aiAnalysis.map((entry, index) => (
                                        <motion.div
                                            key={index}
                                            initial={{ opacity: 0, x: -10 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: 0.3 + index * 0.1 }}
                                            className="flex items-start space-x-2"
                                        >
                                            <span className="text-terminal-dim">{entry.time}</span>
                                            <span className={`
                        ${entry.type === 'AI' ? 'text-neon-green' : ''}
                        ${entry.type === 'INFO' ? 'text-blue-400' : ''}
                        ${entry.type === 'SUGGESTION' ? 'text-yellow-400' : ''}
                        ${entry.type === 'DONE' ? 'text-neon-green' : ''}
                      `}>
                                                [{entry.type}]
                                            </span>
                                            <span className="text-terminal-text flex-1">{entry.message}</span>
                                        </motion.div>
                                    ))}
                                </div>
                                <div className="flex space-x-3 mt-4">

                                    <GlowButton
                                        leftIcon={<IconCopy className="w-4 h-4" />}
                                        title="Copy Fix"
                                        onClick={copyToClipboard}
                                        className="text-terminal-bg font-mono text-sm"
                                    />

                                    <motion.button
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        className="flex items-center space-x-2 px-4 py-2 border border-neon-green text-neon-green font-mono text-sm rounded-lg hover:bg-neon-green hover:text-terminal-bg transition-all duration-300"
                                    >
                                        <IconCircleCheck className="w-4 h-4" />
                                        <span>Apply Fix</span>
                                    </motion.button>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.3 }}
                            className="border border-terminal-border rounded-lg bg-terminal-panel p-6"
                        >
                            <h3 className="text-lg font-mono font-semibold text-neon-green mb-4">Discussion</h3>
                            <div className="space-y-4 mb-6">
                                {comments.map((comment, index) => (
                                    <motion.div
                                        key={comment.id}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: 0.4 + index * 0.1 }}
                                        className="border border-terminal-border/50 rounded-lg p-4 bg-terminal-bg/50"
                                    >
                                        <div className="flex items-center space-x-2 mb-2">
                                            <IconUser className="w-4 h-4 text-neon-green" />
                                            <span className="font-mono text-sm text-neon-green">{comment.author}</span>
                                            <span className="text-terminal-dim font-mono text-xs">{comment.timestamp}</span>
                                        </div>
                                        <p className="text-terminal-text text-sm leading-relaxed">{comment.content}</p>
                                    </motion.div>
                                ))}
                            </div>

                            <div className="border border-terminal-border/50 rounded-lg p-4 bg-terminal-bg/30">
                                <div className="flex items-center space-x-2 mb-3">
                                    <IconMessage className="w-4 h-4 text-neon-green" />
                                    <span className="font-mono text-sm text-neon-green">Add Comment</span>
                                </div>
                                <div className="flex space-x-3">
                                    <input
                                        type="text"
                                        value={newComment}
                                        onChange={(e) => setNewComment(e.target.value)}
                                        placeholder=">_ Type your comment..."
                                        className="flex-1 bg-terminal-bg border border-terminal-border rounded-lg px-4 py-2 text-terminal-text font-mono text-sm focus:outline-none focus:border-neon-green transition-colors"
                                        onKeyPress={(e) => e.key === 'Enter' && handleAddComment()}
                                    />
                                    <motion.button
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        onClick={handleAddComment}
                                        className="px-4 py-2 bg-neon-green text-terminal-bg font-mono text-sm rounded-lg hover:bg-neon-teal transition-all duration-300"
                                    >
                                        <IconSend className="w-4 h-4" />
                                    </motion.button>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    <div className="space-y-6">
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.1 }}
                            className="border border-terminal-border rounded-lg bg-terminal-panel p-6"
                        >
                            <h3 className="text-lg font-mono font-semibold text-neon-green mb-4">Issue Details</h3>
                            <div className="space-y-4">
                                <div className="flex items-center space-x-3">
                                    <IconUser className="w-4 h-4 text-neon-green" />
                                    <div>
                                        <div className="font-mono text-sm text-terminal-text">{issue.createdBy}</div>
                                        <div className="font-mono text-xs text-terminal-dim">{issue.createdEmail}</div>
                                    </div>
                                </div>
                                <div className="flex items-center space-x-3">
                                    <IconCalendar className="w-4 h-4 text-neon-green" />
                                    <div>
                                        <div className="font-mono text-sm text-terminal-text">Created: {issue.createdDate}</div>
                                        <div className="font-mono text-xs text-terminal-dim">Updated: {issue.lastUpdated}</div>
                                    </div>
                                </div>
                                <div>
                                    <div className="flex items-center space-x-2 mb-2">
                                        <IconTag className="w-4 h-4 text-neon-green" />
                                        <span className="font-mono text-sm text-terminal-text">Tags</span>
                                    </div>
                                    <div className="flex flex-wrap gap-2">
                                        {issue.tags.map((tag, index) => (
                                            <span
                                                key={index}
                                                className="px-2 py-1 bg-neon-green/10 border border-neon-green/30 text-neon-green rounded text-xs font-mono"
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="border border-terminal-border rounded-lg bg-terminal-panel p-6"
                        >
                            <h3 className="text-lg font-mono font-semibold text-neon-green mb-4">Actions</h3>
                            <div className="space-y-3">
                                <div className="relative">
                                    <button
                                        onClick={() => setShowStatusDropdown(!showStatusDropdown)}
                                        className="w-full flex items-center justify-between px-4 py-2 bg-terminal-bg border border-terminal-border rounded-lg text-terminal-text font-mono text-sm hover:border-neon-green transition-colors"
                                    >
                                        <span>Change Status</span>
                                        <IconChevronDown className="w-4 h-4" />
                                    </button>
                                    {showStatusDropdown && (
                                        <motion.div
                                            initial={{ opacity: 0, y: -10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            className="absolute top-full left-0 right-0 mt-1 bg-terminal-panel border border-terminal-border rounded-lg shadow-lg z-10"
                                        >
                                            {['open', 'in-progress', 'resolved'].map((statusOption) => (
                                                <button
                                                    key={statusOption}
                                                    onClick={() => {
                                                        setStatus(statusOption);
                                                        setShowStatusDropdown(false);
                                                    }}
                                                    className="w-full px-4 py-2 text-left font-mono text-sm text-terminal-text hover:bg-terminal-bg hover:text-neon-green transition-colors"
                                                >
                                                    {statusOption.replace('-', ' ').toUpperCase()}
                                                </button>
                                            ))}
                                        </motion.div>
                                    )}
                                </div>
                                <motion.button
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    className="w-full flex items-center justify-center space-x-2 px-4 py-2 bg-terminal-bg border border-terminal-border rounded-lg text-terminal-text font-mono text-sm hover:border-neon-green hover:text-neon-green transition-all duration-300"
                                >
                                    <IconUserPlus className="w-4 h-4" />
                                    <span>Assign Developer</span>
                                </motion.button>

                                <GlowButton
                                    leftIcon={<IconCircleCheck className="w-4 h-4" />}
                                    onClick={() => { }}
                                    title="Close Issue"
                                    className="w-full py-2 font-mono text-sm font-medium "
                                />
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.3 }}
                            className="border border-terminal-border rounded-lg bg-terminal-panel p-6"
                        >
                            <h3 className="text-lg font-mono font-semibold text-neon-green mb-4">Activity Timeline</h3>
                            <div className="space-y-4">
                                {activityTimeline.map((activity, index) => (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: 0.4 + index * 0.1 }}
                                        className="flex items-start space-x-3"
                                    >
                                        <div className="w-2 h-2 rounded-full bg-neon-green mt-2 flex-shrink-0"></div>
                                        <div className="flex-1">
                                            <div className="font-mono text-sm text-terminal-text">{activity.description}</div>
                                            <div className="font-mono text-xs text-terminal-dim">{activity.user} • {activity.timestamp}</div>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default IssueDetails