import { motion } from 'framer-motion';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

export default function MessageBubble({ message }) {
    const isUser = message.sender === 'user';

    if (message.id === '1') {
        return (
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '4rem 1rem', textAlign: 'center' }}
            >
                <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'var(--text-primary)', marginBottom: '0.5rem', textShadow: '0 0 20px rgba(255,255,255,0.2)' }}>
                    I'm Siggy
                </h1>
                <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', maxWidth: '400px', lineHeight: '1.6' }}>
                    Your personal AI assistant cum rekt trader advisor. Ask me anything.
                </p>
            </motion.div>
        );
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className={`message-bubble-wrapper ${isUser ? 'user' : 'siggy'}`}
        >
            <div className="message-content-wrapper">
                {!isUser && (
                    <img src="/siggy_avatar.jpg" alt="Siggy" className="avatar-small" />
                )}
                <div className={`message-bubble ${isUser ? 'user' : 'siggy'}`}>
                    <ReactMarkdown
                        remarkPlugins={[remarkGfm]}
                        components={{
                            p: ({ node, ...props }) => <p className="leading-relaxed" {...props} />,
                            em: ({ node, ...props }) => <em className="text-text-secondary italic" {...props} />,
                            strong: ({ node, ...props }) => <strong className="font-semibold text-text-primary" {...props} />,
                            ul: ({ node, ...props }) => <ul className="list-disc ml-4 mb-2" {...props} />,
                            li: ({ node, ...props }) => <li className="mb-1" {...props} />,
                            h3: ({ node, ...props }) => <h3 style={{ textAlign: 'center', fontSize: '1.3rem', fontWeight: 'bold', color: 'var(--text-primary)', margin: '0.5rem 0' }} {...props} />,
                            h4: ({ node, ...props }) => <h4 style={{ textAlign: 'center', fontSize: '0.95rem', color: 'var(--text-secondary)', fontWeight: 'normal', marginBottom: '1rem' }} {...props} />,
                        }}
                    >
                        {message.text}
                    </ReactMarkdown>
                </div>
            </div>
        </motion.div>
    );
}
